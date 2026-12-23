import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      tenantSlug,
      amount,
      sourceType,
      sourceId,
      metadata,
      customerName,
      customerEmail,
      customerPhone,
      method = 'ONLINE',
    } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }
    if (!sourceType) {
      return NextResponse.json(
        { error: 'sourceType required' },
        { status: 400 },
      );
    }

    let tenantId: string | null = null;
    if (tenantSlug) {
      const tenant = await prisma.tenant.findUnique({
        where: { slug: tenantSlug },
        select: { id: true },
      });
      tenantId = tenant?.id ?? null;
    }

    // 👇 COD — no Razorpay
    if (method === 'COD') {
      const payment = await prisma.payment.create({
        data: {
          tenantId,
          amount,
          currency: 'INR',
          status: 'PENDING',
          method: 'COD',
          sourceType,
          sourceId,
          metadata: metadata ?? {},
          customerName,
          customerEmail,
          customerPhone,
        },
      });

      return NextResponse.json({
        paymentId: payment.id, // 👈 ye zaroori hai
        mode: 'COD',
        status: 'PENDING',
      });
    }

    // 👇 ONLINE — Razorpay order banao
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `${sourceType}_${Date.now()}`,
    });

    const payment = await prisma.payment.create({
      data: {
        tenantId,
        amount,
        currency: 'INR',
        status: 'PENDING',
        method: 'ONLINE',
        razorpayOrderId: order.id,
        sourceType,
        sourceId,
        metadata: metadata ?? {},
        customerName,
        customerEmail,
        customerPhone,
      },
    });

    // 👇 YAHAN DHYAN DO: paymentId return hona zaroori hai
    return NextResponse.json({
      paymentId: payment.id,
      orderId: order.id,
      amount: order.amount,
      mode: 'ONLINE',
    });
  } catch (err: any) {
    console.error('Payment create error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
