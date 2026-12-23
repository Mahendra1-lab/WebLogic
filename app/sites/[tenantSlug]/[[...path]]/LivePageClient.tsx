'use client';

import { useState } from 'react';
import { Puck, Render } from '@measured/puck';
import { useUser } from '@clerk/nextjs';
import { puckConfig } from '@/lib/puck-config';
import '@measured/puck/puck.css';
import { savePageContent } from '@/app/editor/[tenantSlug]/[pageSlug]/actions';

export default function LivePageClient({
  tenant,
  page,
  tenantSlug,
  slug,
}: any) {
  const [isEditing, setIsEditing] = useState(false);
  const { isSignedIn } = useUser();

  // Safe data fallback for Puck
  const safeData =
    page?.content && page.content.content
      ? page.content
      : { content: [], root: { props: {} } };

  // ====================================================
  // ✅ MENU ORDER FIX: Home pehle, About us dusre, baaki baad me
  // ====================================================
  const pages = [...(tenant.pages || [])];

  const homePage = pages.find(
    (p: any) => p.slug?.toLowerCase() === 'home' || p.slug === '/',
  );
  const aboutPage = pages.find(
    (p: any) =>
      p.slug?.toLowerCase() === 'about' ||
      p.slug?.toLowerCase() === 'about-us' ||
      p.title?.toLowerCase().includes('about'),
  );
  const otherPages = pages.filter(
    (p: any) => p.id !== homePage?.id && p.id !== aboutPage?.id,
  );

  const sortedPages = [
    ...(homePage ? [homePage] : []),
    ...(aboutPage ? [aboutPage] : []),
    ...otherPages,
  ];

  // 🎨 EDIT MODE (Full Screen)
  if (isEditing) {
    return (
      <div className='h-screen w-full relative bg-gray-100'>
        <div className='fixed top-0 left-0 w-full bg-gray-900 text-white p-3 flex justify-between items-center z-[9999]'>
          <div className='font-bold'>
            Editing: {tenant.name} / {slug}
          </div>
          <div className='flex gap-3'>
            <button
              onClick={() => setIsEditing(false)}
              className='bg-gray-700 px-4 py-1.5 rounded text-sm hover:bg-gray-600 transition'
            >
              Cancel (Exit)
            </button>
          </div>
        </div>

        <div className='pt-14 h-full overflow-y-auto'>
          <Puck
            config={puckConfig}
            data={safeData}
            onPublish={async (data) => {
              await savePageContent(tenantSlug, slug, data);
              alert('Page updated successfully!');
              setIsEditing(false);
              window.location.reload();
            }}
          >
            <Puck.Preview />
          </Puck>
        </div>
      </div>
    );
  }

  // 👁️ VIEW MODE (Normal Website)
  return (
    <>
      {/* ====================================================
          NAVIGATION BAR (MENU) — ONLY THIS SECTION CHANGED
         ==================================================== */}
      <nav className='bg-[#3b7474] text-white shadow-md sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-6 h-16 flex justify-between items-center'>
          {/* Brand / Logo */}
          <a
            href={`http://${tenantSlug}.localhost:3000`}
            className='font-bold text-xl text-white'
          >
            {tenant.name}
          </a>

          {/* Menu Links in Strict Order */}
          <div className='flex items-center gap-6 text-sm font-medium'>
            {sortedPages.map((p: any) => (
              <a
                key={p.id}
                href={`http://${tenantSlug}.localhost:3000${
                  p.slug === 'home' ? '' : `/${p.slug}`
                }`}
                className='hover:text-gray-200 transition-colors'
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* MAIN PAGE CONTENT */}
      <main>
        <Render config={puckConfig} data={safeData} />
      </main>

      {/* 👇 Floating Edit Button */}
      {isSignedIn && (
        <button
          onClick={() => setIsEditing(true)}
          className='fixed bottom-8 right-8 z-[9999] bg-blue-600 text-white px-6 py-3 rounded-full shadow-2xl font-bold hover:bg-blue-700 transition flex items-center gap-2 hover:scale-105 transform duration-200'
        >
          ✏️ Edit this Page
        </button>
      )}
    </>
  );
}
