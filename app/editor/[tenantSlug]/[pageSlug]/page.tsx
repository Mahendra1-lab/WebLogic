import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import EditorClient from './EditorClient';
import { notFound } from 'next/navigation';
import { CartProvider } from '@/app/[tenantSlug]/context/CartContext';

// 👇 Ab params yahan await hoga (Suspense ke andar)
async function EditorData({
  params,
}: {
  params: Promise<{ tenantSlug: string; pageSlug: string }>;
}) {
  const { tenantSlug, pageSlug } = await params;

  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
    include: { pages: true },
  });

  if (!tenant) notFound();

  const page = tenant.pages.find((p) => p.slug === pageSlug);
  if (!page) notFound();

  const initialData = {
    content: Array.isArray(page.content) ? page.content : [],
    root: page.root || { props: {} },
  };

  return (
    <CartProvider>
      <EditorClient
        tenantSlug={tenantSlug}
        pageSlug={pageSlug}
        tenantName={tenant.name}
        initialData={initialData}
      />
    </CartProvider>
  );
}

// 👇 Main Page ab async nahi hai, aur params ko await nahi kar raha
export default function EditorPage({
  params,
}: {
  params: Promise<{ tenantSlug: string; pageSlug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className='min-h-screen flex items-center justify-center bg-gray-50'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900'></div>
        </div>
      }
    >
      <EditorData params={params} />
    </Suspense>
  );
}
