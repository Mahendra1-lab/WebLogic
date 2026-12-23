export const instant = false;

import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import SiteSearch from './SiteSearch';

export default async function DashboardPage() {
  const user = await currentUser();

  const mySites = await prisma.tenant.findMany({
    where: { ownerId: user?.id },
    include: { pages: true },
    orderBy: { createdAt: 'desc' },
  });

  const totalSites = mySites.length;
  const totalPages = mySites.reduce(
    (acc, s) => acc + (s.pages?.length || 0),
    0,
  );

  // 👇 Sirf is user ke tenants ki AMC bookings
  const tenantIds = mySites.map((s) => s.id);

  const amcBookings =
    tenantIds.length > 0
      ? await prisma.aMCBooking.findMany({
          where: { tenantId: { in: tenantIds } },
          orderBy: { createdAt: 'desc' },
          include: {
            tenant: { select: { name: true, slug: true } },
          },
        })
      : [];

  const totalAmcBookings = amcBookings.length;
  const confirmedAmcBookings = amcBookings.filter(
    (b) => b.status === 'CONFIRMED',
  ).length;

  // 👇 Har tenant ki booking count
  const bookingsByTenant = amcBookings.reduce((acc: any, booking) => {
    const name = booking.tenant?.name || 'Unknown';
    if (!acc[name]) {
      acc[name] = {
        name,
        slug: booking.tenant?.slug || '',
        count: 0,
        confirmed: 0,
      };
    }
    acc[name].count += 1;
    if (booking.status === 'CONFIRMED') acc[name].confirmed += 1;
    return acc;
  }, {});

  const tenantBookingList = Object.values(bookingsByTenant) as any[];

  const recentActivity = mySites.slice(0, 4).map((s) => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    time: 'recently',
    action: 'Site active',
  }));

  const planLimit = 10;
  const usagePercent = Math.min(
    100,
    Math.round((totalSites / planLimit) * 100),
  );

  // 👇 Button text dynamic — agar tenant me booking hai to uska naam dikhao
  const amcButtonLabel =
    tenantBookingList.length > 0
      ? `${tenantBookingList[0].name} AMC Bookings`
      : 'AMC Bookings';

  return (
    <div className='min-h-screen bg-[#F7F8FC] p-6 md:p-10 text-slate-900'>
      <div className='max-w-7xl mx-auto'>
        {/* HEADER */}
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
          <div>
            <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-3 border border-indigo-100'>
              <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
              Workspace Overview
            </div>
            <h1 className='text-4xl font-extrabold tracking-tight text-slate-900'>
              My Sites
            </h1>
            <p className='text-slate-500 mt-1.5 text-base'>
              Manage all your websites from one central dashboard.
            </p>
          </div>

          <div className='flex gap-3 flex-wrap'>
            {/* 👇 AMC Bookings Button — sirf tab dikhe jab booking hai */}
            {totalAmcBookings > 0 && (
              <Link
                href='/dashboard/amc-bookings'
                className='inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-6 py-3.5 rounded-xl font-bold text-sm transition-all border border-slate-200 shadow-sm hover:-translate-y-0.5'
              >
                📋 {amcButtonLabel}
                <span className='bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full'>
                  {totalAmcBookings}
                </span>
              </Link>
            )}

            <Link
              href='/dashboard/new'
              className='group inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-slate-900/20 hover:-translate-y-0.5'
            >
              <svg
                className='w-4 h-4 group-hover:rotate-90 transition-transform'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2.5}
                  d='M12 4v16m8-8H4'
                />
              </svg>
              Create New Website
            </Link>
          </div>
        </div>

        {/* STATS GRID */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8'>
          <div className='group bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
                  Total Sites
                </p>
                <p className='text-4xl font-extrabold text-slate-900 mt-1'>
                  {totalSites}
                </p>
              </div>
              <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform'>
                <svg
                  className='w-6 h-6'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={1.8}
                    d='M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9'
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className='group bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
                  Total Pages
                </p>
                <p className='text-4xl font-extrabold text-slate-900 mt-1'>
                  {totalPages}
                </p>
              </div>
              <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-110 transition-transform'>
                <svg
                  className='w-6 h-6'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={1.8}
                    d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className='group bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-[11px] font-bold uppercase tracking-wider text-slate-400'>
                  System Status
                </p>
                <p className='text-4xl font-extrabold text-emerald-600 mt-1'>
                  Active
                </p>
              </div>
              <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform'>
                <svg
                  className='w-6 h-6'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={1.8}
                    d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 👇 AMC Bookings Section — sirf tab dikhe jab booking hai */}
        {totalAmcBookings > 0 && (
          <div className='mb-8'>
            <div className='flex items-center justify-between mb-4'>
              <div>
                <h2 className='text-xl font-extrabold text-slate-900'>
                  AMC Bookings
                </h2>
                <p className='text-xs text-slate-500 mt-0.5'>
                  Bookings received by your sites.
                </p>
              </div>
              <Link
                href='/dashboard/amc-bookings'
                className='text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full hover:bg-indigo-100 transition'
              >
                View All →
              </Link>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              {tenantBookingList.map((t: any) => (
                <Link
                  key={t.slug}
                  href='/dashboard/amc-bookings'
                  className='group bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-4'
                >
                  <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-110 transition-transform'>
                    <svg
                      className='w-6 h-6'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={1.8}
                        d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
                      />
                    </svg>
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-bold text-slate-900 truncate'>
                      {t.name}
                    </p>
                    <p className='text-xs text-slate-500'>
                      {t.count} booking{t.count > 1 ? 's' : ''} ·{' '}
                      <span className='text-emerald-600 font-semibold'>
                        {t.confirmed} confirmed
                      </span>
                    </p>
                  </div>
                  <div className='text-2xl font-extrabold text-slate-900'>
                    {t.count}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* MAIN GRID */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* LEFT COLUMN */}
          <div className='lg:col-span-1 space-y-6'>
            <div className='relative bg-[#0A0A0A] text-white rounded-3xl p-7 shadow-2xl shadow-black/20 overflow-hidden group'>
              <div className='absolute -top-20 -right-20 w-56 h-56 bg-[#FF5A00]/30 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF5A00]/40 transition' />
              <div className='relative z-10'>
                <div className='w-12 h-12 bg-white/10 border border-white/15 rounded-2xl flex items-center justify-center mb-6 backdrop-blur'>
                  <svg
                    className='w-6 h-6 text-[#FF5A00]'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2.5}
                      d='M12 4v16m8-8H4'
                    />
                  </svg>
                </div>
                <h2 className='text-2xl font-extrabold mb-2 tracking-tight'>
                  Start a new site
                </h2>
                <p className='text-slate-400 text-sm mb-7 leading-relaxed'>
                  Use our guided wizard to create your perfect website in
                  minutes — no coding required.
                </p>
                <Link
                  href='/dashboard/new'
                  className='block w-full text-center bg-white text-black py-3.5 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all hover:-translate-y-0.5 shadow-lg'
                >
                  Create New Website +
                </Link>
              </div>
            </div>

            <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-sm font-extrabold text-slate-900'>
                  Plan Usage
                </h3>
                <span className='text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100'>
                  Free Plan
                </span>
              </div>

              <div className='mb-2 flex items-end justify-between'>
                <div>
                  <p className='text-xs text-slate-500 font-medium'>
                    Sites used
                  </p>
                  <p className='text-lg font-extrabold text-slate-900'>
                    {totalSites}{' '}
                    <span className='text-sm text-slate-400 font-semibold'>
                      / {planLimit}
                    </span>
                  </p>
                </div>
                <span className='text-xs font-bold text-indigo-600'>
                  {usagePercent}%
                </span>
              </div>

              <div className='h-2 bg-slate-100 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all'
                  style={{ width: `${usagePercent}%` }}
                />
              </div>

              <Link
                href='/dashboard/billing'
                className='mt-4 block text-center bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 transition'
              >
                Upgrade Plan →
              </Link>
            </div>

            <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm'>
              <h3 className='text-sm font-extrabold text-slate-900 mb-4'>
                Recent Activity
              </h3>
              {recentActivity.length === 0 ? (
                <p className='text-xs text-slate-400'>
                  No activity yet. Create your first site!
                </p>
              ) : (
                <ul className='space-y-3'>
                  {recentActivity.map((a) => (
                    <li key={a.id} className='flex items-start gap-3'>
                      <span className='w-2 h-2 mt-1.5 rounded-full bg-emerald-500 flex-shrink-0' />
                      <div className='min-w-0 flex-1'>
                        <p className='text-xs font-bold text-slate-900 truncate'>
                          {a.name}
                        </p>
                        <p className='text-[11px] text-slate-500'>
                          {a.action} ·{' '}
                          <span className='text-slate-400'>{a.time}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className='lg:col-span-2'>
            <div className='flex items-center justify-between mb-4'>
              <div>
                <h2 className='text-xl font-extrabold text-slate-900'>
                  Your Websites
                </h2>
                <p className='text-xs text-slate-500 mt-0.5'>
                  Search, manage, or open any site.
                </p>
              </div>
              <span className='text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full'>
                {totalSites} {totalSites === 1 ? 'site' : 'sites'}
              </span>
            </div>

            {mySites.length === 0 ? (
              <div className='bg-white rounded-2xl p-12 border-2 border-dashed border-slate-200 text-center'>
                <div className='w-16 h-16 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-100'>
                  <svg
                    className='w-8 h-8 text-indigo-500'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={1.5}
                      d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                    />
                  </svg>
                </div>
                <h3 className='text-lg font-bold text-slate-900 mb-1'>
                  No websites yet
                </h3>
                <p className='text-slate-500 text-sm mb-6 max-w-sm mx-auto'>
                  You haven&apos;t created any website yet. Start your first one
                  on the left side!
                </p>
                <Link
                  href='/dashboard/new'
                  className='inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition'
                >
                  Create your first site →
                </Link>
              </div>
            ) : (
              <SiteSearch sites={mySites} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
