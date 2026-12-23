import React from 'react';
import { notFound } from 'next/navigation';
import { pagesData } from '../data/menuData';

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pagesData[slug];
  if (!page) return notFound();

  return (
    <main className='section' style={{ paddingTop: '8rem' }}>
      <div className='container'>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
        <div className='tools-grid' style={{ marginTop: '2rem' }}>
          {page.items.map((item) => (
            <div className='tool-card' key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(pagesData).map((slug) => ({ slug }));
}
