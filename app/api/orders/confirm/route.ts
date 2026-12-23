import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { orderId, paymentId, mode, customerEmail, customerName, amount } =
      await req.json();

    if (!orderId) {
      return NextResponse.json({ error: 'orderId required' }, { status: 400 });
    }

    // Order PAID karo
    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        status: mode === 'COD' ? 'COD_CONFIRMED' : 'PAID',
        paymentStatus: mode === 'COD' ? 'COD_PENDING' : 'PAID',
      },
    });

    // Email bhejo
    if (customerEmail && process.env.RESEND_API_KEY) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'onboarding@resend.dev',
            to: customerEmail,
            subject: `Order Confirmed #${orderId.slice(0, 8)}`,
            html: `
              <h1>Thank you for your order, ${customerName}!</h1>
              <p>Your order has been confirmed.</p>
              <p><strong>Order ID:</strong> #${orderId}</p>
              <p><strong>Amount:</strong> ₹${amount?.toLocaleString('en-IN')}</p>
              <p><strong>Payment Method:</strong> ${mode}</p>
              <p>We'll notify you when your order ships.</p>
            `,
            text: `Thank you for your order, ${customerName}! Order ID: #${orderId}. Amount: ₹${amount}. Payment: ${mode}.`, // 👈 plain text
          }),
        });
      } catch (e) {
        console.error('Email error:', e);
      }
    }

    return NextResponse.json({ success: true, order });
  } catch (err: any) {
    console.error('Order confirm error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
