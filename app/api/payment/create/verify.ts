import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const {
      paymentId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expected !== razorpay_signature) {
      await prisma.payment.update({
        where: { id: paymentId },
        data: { status: 'FAILED' },
      });
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'PAID',
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      },
    });

    if (payment.sourceType === 'AMC_BOOKING' && payment.sourceId) {
      await prisma.aMCBooking.update({
        where: { id: payment.sourceId },
        data: {
          paymentStatus: 'PAID',
          razorpayPaymentId: razorpay_payment_id,
          status: 'CONFIRMED',
        },
      });
    }

    if (payment.sourceType === 'PRODUCT_ORDER' && payment.sourceId) {
      await prisma.order.update({
        where: { id: payment.sourceId },
        data: { status: 'PAID' },
      });
    }

    return NextResponse.json({ success: true, payment });
  } catch (err: any) {
    console.error('Payment verify error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
