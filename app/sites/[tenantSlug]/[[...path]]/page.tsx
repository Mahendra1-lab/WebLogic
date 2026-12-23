import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import PuckRender from './PuckRender';
import React from 'react';
import { CartProvider } from '@/app/[tenantSlug]/context/CartContext';
import CartDrawer from '@/app/[tenantSlug]/components/CartDrawer';

export const instant = false;

export default async function TenantPage({
  params,
}: {
  params: Promise<{ tenantSlug: string; path?: string[] }>;
}) {
  const { tenantSlug, path } = await params;

  // 👇 FIX 1: Home page ke liye slug '/' hota hai, 'home' nahi.
  const slug = path ? path.join('/') : '/';

  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
    include: { pages: true },
  });

  if (!tenant) notFound();

  // ✅ STRICT MENU ORDER: Home FIRST, then creation order
  const sortedPages = [...(tenant.pages || [])]
    .filter((p: any) => p.status === 'PUBLISHED')
    .sort((a: any, b: any) => {
      const aIsHome = (a.slug || '').toLowerCase() === 'home' || a.slug === '/';
      const bIsHome = (b.slug || '').toLowerCase() === 'home' || b.slug === '/';

      if (aIsHome && !bIsHome) return -1;
      if (!aIsHome && bIsHome) return 1;

      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeA - timeB;
    });

  // 👇 FIX 2: Agar exact match nahi mila, toh backup ke liye 'home' bhi check karein
  const page = tenant.pages.find(
    (p) => p.slug === slug || (slug === '/' && p.slug === 'home'),
  );

  if (!page) {
    return (
      <div className='p-10 font-sans text-center mt-20'>
        <h1 className='text-4xl font-bold text-red-600'>404</h1>
        <p className='text-gray-600 mt-2'>Page not found on this website.</p>
        <p className='text-sm text-gray-400 mt-4'>
          Looking for slug: &quot;{slug}&quot; <br />
          Available slugs: {tenant.pages.map((p) => `"${p.slug}"`).join(', ')}
        </p>
      </div>
    );
  }

  return (
    <div
      className='min-h-screen bg-white'
      style={
        {
          '--theme-color': tenant.themeColor || '#2563eb',
        } as React.CSSProperties
      }
    >
      <nav
        className='w-full py-4 px-8 shadow-md sticky top-0 z-50'
        style={{
          backgroundColor: tenant.navbarColor || '#111827',
          color: tenant.navTextColor || '#ffffff',
        }}
      >
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          {/* Logo / Brand Name */}
          <a
            href={`http://${tenantSlug}.localhost:3000`}
            className='font-bold text-xl hover:opacity-80 transition flex items-center gap-2'
          >
            {tenant.logo ? (
              <img
                src={tenant.logo}
                alt={tenant.name}
                className='h-10 w-auto object-contain'
              />
            ) : (
              <span>{tenant.name}</span>
            )}
          </a>

          {/* Menu Links — sortedPages use karein */}
          <div className='flex gap-6 font-medium'>
            {sortedPages.map((p: any) => (
              <a
                key={p.id}
                href={`http://${tenantSlug}.localhost:3000${
                  p.slug === '/' || p.slug === 'home' ? '' : `/${p.slug}`
                }`}
                className='hover:text-blue-400 transition'
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className='pb-20'>
        <CartProvider>
          <PuckRender data={page} />
          <CartDrawer tenantSlug={tenantSlug} />
        </CartProvider>
      </main>
    </div>
  );
}
