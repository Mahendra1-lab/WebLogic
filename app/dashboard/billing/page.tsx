import Link from 'next/link';
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

const plans = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'Up to 3 websites',
      '5 pages per site',
      'Basic templates',
      'Community support',
      'Subdomain hosting',
    ],
    cta: 'Current Plan',
    current: true,
  },
  {
    name: 'Pro',
    price: 29,
    period: 'month',
    description: 'For growing businesses',
    features: [
      'Unlimited websites',
      'Unlimited pages',
      'Premium templates',
      'Custom domains',
      'Priority support',
      'Advanced analytics',
      'Remove branding',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 99,
    period: 'month',
    description: 'For large teams & agencies',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'White-label solution',
      'Dedicated account manager',
      'SLA guarantee',
      'Custom integrations',
      'API access',
    ],
    cta: 'Contact Sales',
  },
];

export default async function BillingPage() {
  const user = await currentUser();

  const mySites = await prisma.tenant.findMany({
    where: { ownerId: user?.id },
    include: { pages: true },
  });

  const totalSites = mySites.length;
  const totalPages = mySites.reduce(
    (acc, s) => acc + (s.pages?.length || 0),
    0,
  );

  return (
    <div className='min-h-screen bg-[#F7F8FC] p-6 md:p-10 text-slate-900'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='mb-10'>
          <Link
            href='/dashboard'
            className='inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition mb-4'
          >
            ← Back to Dashboard
          </Link>
          <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-3 border border-indigo-100'>
            <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
            Billing & Plans
          </div>
          <h1 className='text-4xl font-extrabold tracking-tight text-slate-900'>
            Upgrade your plan
          </h1>
          <p className='text-slate-500 mt-1.5 text-base max-w-2xl'>
            Unlock more websites, pages, and premium features. Cancel anytime.
          </p>
        </div>

        {/* Current usage */}
        <div className='bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm mb-10'>
          <div className='flex items-center justify-between mb-4'>
            <h3 className='text-sm font-extrabold text-slate-900'>
              Current Usage
            </h3>
            <span className='text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100'>
              Free Plan
            </span>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <p className='text-xs text-slate-500 font-medium'>Sites used</p>
              <p className='text-2xl font-extrabold text-slate-900'>
                {totalSites}{' '}
                <span className='text-sm text-slate-400 font-semibold'>
                  / 3
                </span>
              </p>
            </div>
            <div>
              <p className='text-xs text-slate-500 font-medium'>Pages used</p>
              <p className='text-2xl font-extrabold text-slate-900'>
                {totalPages}{' '}
                <span className='text-sm text-slate-400 font-semibold'>
                  / 15
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl p-7 border shadow-sm flex flex-col ${
                plan.popular
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-xl'
                  : 'border-slate-200/70'
              }`}
            >
              {plan.popular && (
                <div className='absolute -top-3 left-1/2 -translate-x-1/2'>
                  <span className='inline-flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg'>
                    Most Popular
                  </span>
                </div>
              )}

              <div className='mb-6'>
                <h2 className='text-xl font-extrabold text-slate-900'>
                  {plan.name}
                </h2>
                <p className='text-slate-500 text-sm mt-1'>
                  {plan.description}
                </p>
              </div>

              <div className='mb-6'>
                <div className='flex items-end gap-1'>
                  <span className='text-4xl font-extrabold text-slate-900'>
                    ${plan.price}
                  </span>
                  <span className='text-sm text-slate-500 font-semibold mb-1'>
                    /{plan.period}
                  </span>
                </div>
              </div>

              <ul className='space-y-3 mb-8 flex-1'>
                {plan.features.map((f) => (
                  <li key={f} className='flex items-start gap-2.5 text-sm'>
                    <svg
                      className='w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2.5}
                        d='M5 13l4 4L19 7'
                      />
                    </svg>
                    <span className='text-slate-700 font-medium'>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                disabled={plan.current}
                className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                  plan.current
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5'
                      : 'bg-slate-900 text-white hover:bg-slate-800 hover:-translate-y-0.5 shadow-lg shadow-slate-900/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ / Trust */}
        <div className='mt-12 text-center'>
          <p className='text-xs text-slate-500'>
            🔒 Secure payments via Stripe · Cancel anytime · No hidden fees
          </p>
        </div>
      </div>
    </div>
  );
}
