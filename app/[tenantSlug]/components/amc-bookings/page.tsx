import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function AMCBookingsPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-7xl mx-auto">Loading AMC bookings...</div>}>
      <AMCBookingsContent />
    </Suspense>
  );
}

async function AMCBookingsContent() {
  const bookings = await prisma.aMCBooking.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      tenant: {
        select: { name: true, slug: true },
      },
    },
  });

  const payments = await prisma.payment.findMany({
    where: { sourceType: 'AMC_BOOKING' },
    orderBy: { createdAt: 'desc' },
  });

  const paymentMap = new Map(payments.map((p) => [p.sourceId, p]));

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === 'CONFIRMED').length,
    pending: bookings.filter((b) => b.status === 'PENDING').length,
    revenue: bookings
      .filter((b) => b.paymentStatus === 'PAID')
      .reduce((sum, b) => sum + b.amount, 0),
  };

  return (
    // ... tumhara pura JSX return (p-6 max-w-7xl mx-auto wala div)
  );
}