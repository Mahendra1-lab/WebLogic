import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function AMCBookingsPage({
  searchParams,
}: {
  searchParams?: { status?: string; q?: string };
}) {
  const user = await currentUser();
  if (!user) redirect('/sign-in');

  // User ke tenants
  const mySites = await prisma.tenant.findMany({
    where: { ownerId: user.id },
    select: { id: true, name: true, slug: true },
  });

  const tenantIds = mySites.map((s) => s.id);

  if (tenantIds.length === 0) {
    return (
      <div className='min-h-screen bg-[#F7F8FC] p-6 md:p-10'>
        <div className='max-w-4xl mx-auto bg-white rounded-2xl p-12 border text-center'>
          <h1 className='text-2xl font-bold text-slate-900 mb-2'>
            No Websites Found
          </h1>
          <p className='text-slate-500 mb-6'>
            Create a website first to receive AMC bookings.
          </p>
          <Link
            href='/dashboard/new'
            className='inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800'
          >
            Create New Website
          </Link>
        </div>
      </div>
    );
  }

  const statusFilter = searchParams?.status || 'ALL';
  const query = (searchParams?.q || '').trim().toLowerCase();

  const bookings = await prisma.aMCBooking.findMany({
    where: {
      tenantId: { in: tenantIds },
      ...(statusFilter !== 'ALL' ? { status: statusFilter } : {}),
    },
    orderBy: { createdAt: 'desc' },
    include: {
      tenant: { select: { name: true, slug: true } },
    },
  });

  // Client-side search (name/email/phone/plan)
  const filtered = query
    ? bookings.filter((b) =>
        [
          b.customerName,
          b.customerEmail,
          b.customerPhone,
          b.planName,
          b.tenant?.name || '',
        ]
          .join(' ')
          .toLowerCase()
          .includes(query),
      )
    : bookings;

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === 'CONFIRMED').length,
    pending: bookings.filter((b) => b.status === 'PENDING').length,
    revenue: bookings
      .filter((b) => b.paymentStatus === 'PAID')
      .reduce((sum, b) => sum + b.amount, 0),
  };

  const statusTabs = ['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED'];

  return (
    <div className='min-h-screen bg-[#F7F8FC] p-6 md:p-10 text-slate-900'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
          <div>
            <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-3 border border-indigo-100'>
              <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
              Bookings Management
            </div>
            <h1 className='text-4xl font-extrabold tracking-tight text-slate-900'>
              AMC Bookings
            </h1>
            <p className='text-slate-500 mt-1.5 text-base'>
              All Solar AMC bookings received by your websites.
            </p>
          </div>

          <Link
            href='/dashboard'
            className='inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-5 py-3 rounded-xl font-bold text-sm transition-all border border-slate-200 shadow-sm'
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-1 sm:grid-cols-4 gap-5 mb-8'>
          <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
            <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
              Total Bookings
            </p>
            <p className='text-4xl font-extrabold text-slate-900 mt-1'>
              {stats.total}
            </p>
          </div>
          <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
            <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
              Confirmed
            </p>
            <p className='text-4xl font-extrabold text-emerald-600 mt-1'>
              {stats.confirmed}
            </p>
          </div>
          <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
            <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
              Pending
            </p>
            <p className='text-4xl font-extrabold text-amber-600 mt-1'>
              {stats.pending}
            </p>
          </div>
          <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
            <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
              Total Revenue
            </p>
            <p className='text-4xl font-extrabold text-indigo-600 mt-1'>
              ₹{stats.revenue.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className='bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm mb-6'>
          <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
            {/* Status Tabs */}
            <div className='flex gap-2 flex-wrap'>
              {statusTabs.map((tab) => {
                const isActive = statusFilter === tab;
                const href =
                  tab === 'ALL'
                    ? '/dashboard/amc-bookings'
                    : `/dashboard/amc-bookings?status=${tab}`;
                return (
                  <Link
                    key={tab}
                    href={href}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </Link>
                );
              })}
            </div>

            {/* Search */}
            <form
              action='/dashboard/amc-bookings'
              method='GET'
              className='flex items-center gap-2'
            >
              {statusFilter !== 'ALL' && (
                <input type='hidden' name='status' value={statusFilter} />
              )}
              <input
                type='text'
                name='q'
                defaultValue={searchParams?.q || ''}
                placeholder='Search customer, email, plan...'
                className='border border-slate-200 rounded-xl px-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500'
              />
              <button
                type='submit'
                className='bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800'
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className='bg-white rounded-2xl p-12 border text-center'>
            <div className='text-5xl mb-4'>📋</div>
            <h3 className='text-lg font-bold text-slate-900 mb-1'>
              No bookings found
            </h3>
            <p className='text-slate-500 text-sm'>
              {query || statusFilter !== 'ALL'
                ? 'Try changing filters or search query.'
                : 'Bookings will appear here when customers book AMC plans.'}
            </p>
          </div>
        ) : (
          <div className='bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden'>
            <div className='overflow-x-auto'>
              <table className='w-full'>
                <thead className='bg-slate-50 border-b'>
                  <tr>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Customer
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Plan
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Duration
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Amount
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Payment
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Status
                    </th>
                    <th className='text-left p-4 text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((booking) => (
                    <tr
                      key={booking.id}
                      className='border-b hover:bg-slate-50 transition'
                    >
                      <td className='p-4'>
                        <p className='font-bold text-slate-900 text-sm'>
                          {booking.customerName}
                        </p>
                        <p className='text-xs text-slate-500'>
                          {booking.customerEmail}
                        </p>
                        <p className='text-xs text-slate-500'>
                          {booking.customerPhone}
                        </p>
                      </td>
                      <td className='p-4'>
                        <p className='font-semibold text-slate-900 text-sm'>
                          {booking.planName}
                        </p>
                        {booking.tenant && (
                          <p className='text-xs text-slate-500 mt-0.5'>
                            {booking.tenant.name}
                          </p>
                        )}
                      </td>
                      <td className='p-4 text-sm text-slate-700'>
                        {booking.durationMonths} month
                        {booking.durationMonths > 1 ? 's' : ''}
                      </td>
                      <td className='p-4 font-bold text-slate-900 text-sm'>
                        ₹{booking.amount.toLocaleString('en-IN')}
                      </td>
                      <td className='p-4'>
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            booking.paymentStatus === 'PAID'
                              ? 'bg-emerald-100 text-emerald-700'
                              : booking.paymentStatus === 'FAILED'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className='p-4'>
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            booking.status === 'CONFIRMED'
                              ? 'bg-emerald-100 text-emerald-700'
                              : booking.status === 'CANCELLED'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className='p-4 text-xs text-slate-600'>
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
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
