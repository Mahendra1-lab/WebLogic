import { Suspense } from 'react';
import TemplateGallery from './TemplateGallery';

// 1. Ek alag component banaya jo params await karega
async function GalleryContent({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  return <TemplateGallery tenantSlug={tenantSlug} />;
}

// 2. Main page jo Suspense ke sath render hoga
export default function Page({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className='p-8 text-center text-gray-500'>
          Loading templates...
        </div>
      }
    >
      <GalleryContent params={params} />
    </Suspense>
  );
}
