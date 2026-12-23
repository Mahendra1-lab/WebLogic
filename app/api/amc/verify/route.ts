import { NextResponse } from 'next/server';
import { PrismaClient } from '@/app/generated/prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      await prisma.aMCBooking.update({
        where: { id: bookingId },
        data: { paymentStatus: 'FAILED' },
      });
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    await prisma.aMCBooking.update({
      where: { id: bookingId },
      data: {
        paymentStatus: 'PAID',
        razorpayPaymentId: razorpay_payment_id,
        status: 'CONFIRMED',
      },
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('AMC verify error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
