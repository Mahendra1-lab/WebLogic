import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      tenantSlug,
      planName,
      durationMonths,
      amount,
      customerName,
      customerPhone,
      customerEmail,
      address,
      notes,
    } = body;

    if (!planName || !durationMonths || !amount) {
      return NextResponse.json({ error: 'Invalid plan data' }, { status: 400 });
    }

    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
      select: { id: true },
    });

    if (!tenant) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 });
    }

    const booking = await prisma.aMCBooking.create({
      data: {
        tenantId: tenant.id,
        planName,
        durationMonths,
        amount,
        customerName,
        customerPhone,
        customerEmail,
        address,
        notes,
        paymentMethod: 'ONLINE',
        paymentStatus: 'PENDING',
        status: 'PENDING',
      },
    });

    return NextResponse.json({ bookingId: booking.id });
  } catch (err: any) {
    console.error('AMC book error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
