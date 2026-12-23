import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      tenantSlug,
      customerName,
      customerEmail,
      customerPhone,
      address,
      items,
      totalAmount,
    } = body;

    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
      select: { id: true },
    });

    if (!tenant) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 });
    }

    const order = await prisma.order.create({
      data: {
        tenantId: tenant.id,
        customerName,
        customerEmail,
        customerPhone,
        address,
        totalAmount,
        items: items ?? [],
        status: 'PENDING',
      },
    });

    return NextResponse.json({ id: order.id });
  } catch (err: any) {
    console.error('Order create error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
