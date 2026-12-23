export async function startPayment(opts: {
  tenantSlug?: string;
  amount: number;
  sourceType:
    | 'AMC_BOOKING'
    | 'PRODUCT_ORDER'
    | 'FORM_SUBMISSION'
    | 'SLOT_BOOKING'
    | 'CUSTOM';
  sourceId?: string;
  metadata?: Record<string, any>;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  method?: 'ONLINE' | 'COD';
  onSuccess?: (payment: any) => void;
  onFailure?: (err: any) => void;
}) {
  try {
    const res = await fetch('/api/payment/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(opts),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Payment init failed');

    // 👇 COD — no Razorpay needed
    if (data.mode === 'COD') {
      await handlePostPayment(opts, data, 'COD');
      opts.onSuccess?.(data);
      return;
    }

    // 👇 ONLINE — Razorpay popup
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.amount,
      currency: 'INR',
      name: opts.metadata?.title || 'Payment',
      description: opts.metadata?.description || '',
      order_id: data.orderId,
      prefill: {
        name: opts.customerName,
        email: opts.customerEmail,
        contact: opts.customerPhone,
      },
      config: {
        display: {
          hide: [
            {
              method: 'upi',
              flows: ['collect'],
            },
          ],
        },
      },
      handler: async (response: any) => {
        if (!data.paymentId) {
          opts.onFailure?.({ error: 'paymentId missing from create response' });
          return;
        }

        const verifyRes = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentId: data.paymentId,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });
        const verifyData = await verifyRes.json();

        if (verifyRes.ok) {
          await handlePostPayment(opts, verifyData, 'ONLINE');
          opts.onSuccess?.(verifyData);
        } else {
          opts.onFailure?.(verifyData);
        }
      },
      theme: { color: '#2563eb' },
    };

    // @ts-ignore
    console.log('Razorpay loaded:', typeof window.Razorpay);
    console.log('Options config:', JSON.stringify(options.config));
    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    opts.onFailure?.(err);
  }
}

// 👇 Source-specific post-payment handling
async function handlePostPayment(
  opts: {
    sourceType: string;
    sourceId?: string;
    tenantSlug?: string;
    customerName?: string;
    customerEmail?: string;
    customerPhone?: string;
    amount: number;
    metadata?: Record<string, any>;
  },
  paymentData: any,
  mode: 'ONLINE' | 'COD',
) {
  try {
    switch (opts.sourceType) {
      case 'PRODUCT_ORDER':
        if (opts.sourceId) {
          const confirmRes = await fetch('/api/orders/confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: opts.sourceId,
              paymentId: paymentData.paymentId,
              mode,
              customerEmail: opts.customerEmail,
              customerName: opts.customerName,
              amount: opts.amount,
            }),
          });

          if (!confirmRes.ok) {
            console.error('Order confirm failed:', await confirmRes.text());
          }
        }
        break;

      case 'AMC_BOOKING':
        // AMCBooking already verify route me CONFIRMED ho chuka hai
        break;

      case 'FORM_SUBMISSION':
        if (opts.sourceId) {
          await fetch('/api/forms/confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              submissionId: opts.sourceId,
              paymentId: paymentData.paymentId,
              mode,
            }),
          }).catch(() => {});
        }
        break;

      case 'SLOT_BOOKING':
        if (opts.sourceId) {
          await fetch('/api/bookings/confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              bookingId: opts.sourceId,
              paymentId: paymentData.paymentId,
              mode,
            }),
          }).catch(() => {});
        }
        break;

      case 'CUSTOM':
        break;
    }
  } catch (e) {
    console.error('Post-payment handling error:', e);
  }
}
