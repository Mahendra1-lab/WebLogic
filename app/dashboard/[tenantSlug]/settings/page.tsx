export const instant = false;
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SettingsForm from './SettingsForm';

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const user = await currentUser();

  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
  });

  if (!tenant || tenant.ownerId !== user?.id) notFound();

  return (
    <div className='min-h-screen bg-[#F7F8FC] p-6 md:p-10 text-slate-900'>
      <div className='max-w-3xl mx-auto'>
        <div className='mb-8'>
          <Link
            href='/dashboard'
            className='inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition mb-4'
          >
            ← Back to Dashboard
          </Link>
          <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-3 border border-indigo-100'>
            <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
            Site Settings
          </div>
          <h1 className='text-4xl font-extrabold tracking-tight text-slate-900'>
            Edit Website
          </h1>
          <p className='text-slate-500 mt-1.5 text-base'>
            Update your site name, URL, logo, and colors.
          </p>
        </div>

        <SettingsForm
          tenantId={tenant.id}
          initialName={tenant.name}
          initialSlug={tenant.slug}
          initialLogo={tenant.logo || ''}
          initialNavBg={tenant.navbarColor || '#111827'}
          initialNavText={tenant.navTextColor || '#ffffff'}
        />
      </div>
    </div>
  );
}
