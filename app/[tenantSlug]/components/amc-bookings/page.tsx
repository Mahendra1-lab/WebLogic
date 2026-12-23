import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

// export const dynamic = 'force-dynamic';

export default function AMCBookingsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 max-w-7xl mx-auto">Loading AMC bookings...</div>
      }
    >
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
    <div className='p-6 max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900'>AMC Bookings</h1>
        <p className='text-gray-600 mt-1'>
          All Solar AMC bookings across tenants
        </p>
      </div>

      {/* Stats */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
        <div className='bg-white p-6 rounded-xl border shadow-sm'>
          <p className='text-sm text-gray-500'>Total Bookings</p>
          <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.total}</p>
        </div>
        <div className='bg-white p-6 rounded-xl border shadow-sm'>
          <p className='text-sm text-gray-500'>Confirmed</p>
          <p className='text-3xl font-bold text-green-600 mt-1'>
            {stats.confirmed}
          </p>
        </div>
        <div className='bg-white p-6 rounded-xl border shadow-sm'>
          <p className='text-sm text-gray-500'>Pending</p>
          <p className='text-3xl font-bold text-amber-600 mt-1'>
            {stats.pending}
          </p>
        </div>
        <div className='bg-white p-6 rounded-xl border shadow-sm'>
          <p className='text-sm text-gray-500'>Total Revenue</p>
          <p className='text-3xl font-bold text-indigo-600 mt-1'>
            ₹{stats.revenue.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Bookings Table */}
      {bookings.length === 0 ? (
        <div className='bg-white rounded-xl border p-12 text-center'>
          <p className='text-gray-500'>No AMC bookings yet.</p>
          <p className='text-sm text-gray-400 mt-2'>
            Bookings will appear here when customers book AMC plans.
          </p>
        </div>
      ) : (
        <div className='bg-white rounded-xl border shadow-sm overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-gray-50 border-b'>
                <tr>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Customer
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Plan
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Duration
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Amount
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Payment
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Status
                  </th>
                  <th className='text-left p-4 text-xs font-semibold text-gray-600 uppercase'>
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => {
                  const payment = paymentMap.get(booking.id);
                  return (
                    <tr
                      key={booking.id}
                      className='border-b hover:bg-gray-50 transition'
                    >
                      <td className='p-4'>
                        <div>
                          <p className='font-semibold text-gray-900'>
                            {booking.customerName}
                          </p>
                          <p className='text-sm text-gray-500'>
                            {booking.customerEmail}
                          </p>
                          <p className='text-sm text-gray-500'>
                            {booking.customerPhone}
                          </p>
                        </div>
                      </td>
                      <td className='p-4'>
                        <span className='font-medium text-gray-900'>
                          {booking.planName}
                        </span>
                        {booking.tenant && (
                          <p className='text-xs text-gray-500 mt-1'>
                            {booking.tenant.name}
                          </p>
                        )}
                      </td>
                      <td className='p-4 text-gray-700'>
                        {booking.durationMonths} month
                        {booking.durationMonths > 1 ? 's' : ''}
                      </td>
                      <td className='p-4 font-semibold text-gray-900'>
                        ₹{booking.amount.toLocaleString('en-IN')}
                      </td>
                      <td className='p-4'>
                        <div className='flex flex-col gap-1'>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium w-fit ${
                              booking.paymentStatus === 'PAID'
                                ? 'bg-green-100 text-green-700'
                                : booking.paymentStatus === 'FAILED'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {booking.paymentStatus}
                          </span>
                          {payment && (
                            <span className='text-xs text-gray-400'>
                              {payment.method}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className='p-4'>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            booking.status === 'CONFIRMED'
                              ? 'bg-green-100 text-green-700'
                              : booking.status === 'CANCELLED'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className='p-4 text-sm text-gray-600'>
                        {new Date(booking.createdAt).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          },
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}