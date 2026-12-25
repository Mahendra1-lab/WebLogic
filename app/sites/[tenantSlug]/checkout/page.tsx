'use client';

import { useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { startPayment } from '@/lib/pay';

export default function CheckoutPage() {
  const { tenantSlug } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<'ONLINE' | 'COD'>('ONLINE');
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    address: '',
  });

  // ✅ URL query se item, price, name lo
  const itemSlug = searchParams.get('item') || '';
  const itemPrice = searchParams.get('price') || '';
  const itemName = searchParams.get('name') || '';

  // Price ko number mein badlo (₹, $, comma hata kar)
  const numericPrice = parseFloat(itemPrice.replace(/[^0-9.]/g, '')) || 0;

  // Cart items (agar direct item click kiya hai toh ek item)
  const cart: any[] =
    itemSlug || numericPrice
      ? [
          {
            name: itemName || itemSlug.replace(/-/g, ' '),
            price: numericPrice,
            quantity: 1,
            slug: itemSlug,
          },
        ]
      : [];

  const totalAmount = numericPrice;

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (totalAmount <= 0) {
      alert('Cart is empty');
      return;
    }
    setLoading(true);

    try {
      console.log('Razorpay loaded:', typeof (window as any).Razorpay);
      console.log('NEXT_PUBLIC key:', process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);

      // 1. Order create karo
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantSlug,
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          address: form.address,
          items: cart,
          totalAmount,
        }),
      });

      const orderText = await orderRes.text();
      let order;
      try {
        order = orderText ? JSON.parse(orderText) : {};
      } catch {
        throw new Error(
          `Server error (${orderRes.status}): ${orderText.slice(0, 100)}`,
        );
      }

      if (!orderRes.ok)
        throw new Error(order.error || `Order failed: ${orderRes.status}`);

      // 2. Payment start karo
      await startPayment({
        tenantSlug: String(tenantSlug),
        amount: totalAmount,
        sourceType: 'PRODUCT_ORDER',
        sourceId: order.id,
        method,
        metadata: {
          title: 'Order Payment',
          description: `Order #${order.id.slice(0, 8)}`,
        },
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        onSuccess: () => {
          // Email bhejo (server-side)
          fetch('/api/email/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: order.id,
              customerEmail: form.customerEmail,
              customerName: form.customerName,
              totalAmount,
            }),
          }).catch(() => {});

          router.push(`/sites/${tenantSlug}/order-success?orderId=${order.id}`);
        },
        onFailure: (err) => {
          alert(err.message || 'Payment failed');
          setLoading(false);
        },
      });
    } catch (err: any) {
      alert(err.message);
      setLoading(false);
    }
  };

  return (
    <div className='max-w-2xl mx-auto p-6'>
      <div className='bg-white rounded-2xl shadow-xl border p-8'>
        <h1 className='text-3xl font-extrabold text-center mb-8'>Checkout</h1>

        <form onSubmit={handleSubmit} className='space-y-5'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Full Name
            </label>
            <input
              name='customerName'
              required
              value={form.customerName}
              onChange={handleChange}
              placeholder='John Doe'
              className='w-full border p-3 rounded-lg'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Email Address
            </label>
            <input
              name='customerEmail'
              type='email'
              required
              value={form.customerEmail}
              onChange={handleChange}
              placeholder='john@example.com'
              className='w-full border p-3 rounded-lg'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Phone Number
            </label>
            <input
              name='customerPhone'
              required
              value={form.customerPhone}
              onChange={handleChange}
              placeholder='+91 98765 43210'
              className='w-full border p-3 rounded-lg'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Delivery Address
            </label>
            <textarea
              name='address'
              required
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder='House No, Street, City, Pincode'
              className='w-full border p-3 rounded-lg'
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className='block text-sm font-bold text-gray-900 mb-3'>
              Payment Method
            </label>
            <div className='space-y-3'>
              <label
                className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition ${
                  method === 'ONLINE'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type='radio'
                  name='paymentMethod'
                  checked={method === 'ONLINE'}
                  onChange={() => setMethod('ONLINE')}
                />
                <div>
                  <p className='font-bold text-sm'>Pay Online (Razorpay)</p>
                  <p className='text-xs text-gray-500'>
                    Cards, UPI, Netbanking, Wallets
                  </p>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition ${
                  method === 'COD'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type='radio'
                  name='paymentMethod'
                  checked={method === 'COD'}
                  onChange={() => setMethod('COD')}
                />
                <div>
                  <p className='font-bold text-sm'>Cash on Delivery (COD)</p>
                  <p className='text-xs text-gray-500'>
                    Pay when order arrives
                  </p>
                </div>
              </label>
            </div>
          </div>

          <div className='bg-gray-50 p-4 rounded-xl flex justify-between items-center'>
            <span className='font-semibold text-gray-700'>Total Amount</span>
            <span className='text-2xl font-extrabold text-gray-900'>
              {itemPrice
                ? itemPrice
                : `₹${totalAmount.toLocaleString('en-IN')}`}
            </span>
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-black text-white font-bold py-3.5 rounded-xl disabled:opacity-50 hover:bg-gray-800 transition'
          >
            {loading
              ? 'Processing...'
              : method === 'COD'
                ? 'Place Order (COD)'
                : `Pay ${itemPrice || `₹${totalAmount.toLocaleString('en-IN')}`} & Order`}
          </button>
        </form>
      </div>
    </div>
  );
}
