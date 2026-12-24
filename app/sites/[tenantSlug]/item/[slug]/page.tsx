import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import PuckRender from '@/app/sites/[tenantSlug]/[[...path]]/PuckRender';

export const instant = false;

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ tenantSlug: string; slug: string }>;
}) {
  const { tenantSlug, slug } = await params;

  // Tenant fetch karo
  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
    include: { pages: { orderBy: { createdAt: 'asc' } } },
  });

  if (!tenant) {
    return (
      <div className='p-10 text-center'>
        <h1 className='text-4xl font-bold text-red-600'>404</h1>
        <p className='text-gray-600 mt-2'>Tenant not found</p>
      </div>
    );
  }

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

  // Home page ka Puck data
  const homePage = await prisma.page.findFirst({
    where: {
      tenantId: tenant.id,
      slug: 'home',
    },
    select: { content: true },
  });

  const rawContent = homePage?.content as any;
  const homeContent: any[] = Array.isArray(rawContent)
    ? rawContent
    : rawContent?.content || [];

  // Puck content se matching item dhundho
  type FoundItem = {
    title: string;
    price?: string;
    image?: string;
    sectionTitle?: string;
    desc?: string;
    tagline?: string;
    features?: string[];
  };

  let foundItem: FoundItem | null = null;

  for (const section of homeContent) {
    const props = section.props || {};
    for (let i = 1; i <= 4; i++) {
      const name = props[`p${i}_name`];
      if (!name) continue;

      const itemSlug = String(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      if (itemSlug === slug) {
        const featuresRaw = props[`p${i}_features`] || '';
        foundItem = {
          title: name,
          price: props[`p${i}_price`] || '',
          image: props[`p${i}_imageUrl`] || '',
          sectionTitle: props.title || '',
          desc: props[`p${i}_desc`] || '',
          tagline: props[`p${i}_tagline`] || '',
          features: featuresRaw
            .split(',')
            .map((f: string) => f.trim())
            .filter(Boolean),
        };
        break;
      }
    }
    if (foundItem) break;
  }

  // Footer section nikaalo
  const footerSection = homeContent.find(
    (c: any) =>
      c.type === 'Footer' || c.type === 'footer' || c.type === 'FOOTER',
  );

  // ====================================================
  // ✅ RICH TEXT FORMATTER (Bold, Italic, Headings, Bullets, Padding)
  // ====================================================
  const formatInline = (text: string) => {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(
        /\*{2,}(.*?)\*{2,}/g,
        '<strong class="font-bold text-gray-900">$1</strong>',
      )
      .replace(
        /_{2,}(.*?)_{2,}/g,
        '<strong class="font-bold text-gray-900">$1</strong>',
      )
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/_(.*?)_/g, '<em class="italic">$1</em>');
  };

  const renderRichDescription = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n');

    return (
      <div className='space-y-4 mb-12'>
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={idx} className='h-2' />;

          // Markdown Headings
          if (trimmed.startsWith('### ')) {
            return (
              <h3
                key={idx}
                className='text-lg font-bold text-gray-900 mt-6 mb-2'
                dangerouslySetInnerHTML={{
                  __html: formatInline(trimmed.replace(/^###\s*/, '')),
                }}
              />
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h2
                key={idx}
                className='text-xl font-bold text-gray-900 mt-8 mb-3'
                dangerouslySetInnerHTML={{
                  __html: formatInline(trimmed.replace(/^##\s*/, '')),
                }}
              />
            );
          }
          if (trimmed.startsWith('# ')) {
            return (
              <h1
                key={idx}
                className='text-2xl font-extrabold text-gray-900 mt-10 mb-4'
                dangerouslySetInnerHTML={{
                  __html: formatInline(trimmed.replace(/^#\s*/, '')),
                }}
              />
            );
          }

          // Emoji headings
          if (/^[📋✅🌞📅🎯🚀💡⚡🔹🔸]/.test(trimmed)) {
            return (
              <h3
                key={idx}
                className='text-xl font-bold text-gray-900 mt-8 mb-3'
                dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
              />
            );
          }

          // Bullet points
          if (/^([•\-\*])\s+/.test(trimmed) && !trimmed.startsWith('**')) {
            const content = trimmed.replace(/^([•\-\*])\s+/, '');
            return (
              <div key={idx} className='flex items-start gap-3 pl-2'>
                <span className='text-orange-500 font-bold mt-0.5'>•</span>
                <span
                  className='text-base text-gray-700 leading-relaxed'
                  dangerouslySetInnerHTML={{ __html: formatInline(content) }}
                />
              </div>
            );
          }

          // Normal paragraph
          return (
            <p
              key={idx}
              className='text-base md:text-lg text-gray-700 leading-relaxed'
              dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className='min-h-screen bg-white'>
      {/* Navbar — Sorted Menu Order */}
      <nav
        className='w-full py-4 px-8 shadow-md sticky top-0 z-50'
        style={{
          backgroundColor: tenant.navbarColor || '#111827',
          color: tenant.navTextColor || '#ffffff',
        }}
      >
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <a
            href={`/sites/${tenantSlug}/home`}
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
          <div className='flex gap-6 font-medium'>
            {sortedPages.map((p: any) => (
              <a
                key={p.id}
                href={`/sites/${tenantSlug}${
                  p.slug === '/' || p.slug === 'home' ? '/home' : `/${p.slug}`
                }`}
                className='hover:text-blue-400 transition'
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className='pb-20'>
        {!foundItem ? (
          <div className='max-w-4xl mx-auto px-6 py-20 text-center'>
            <h1 className='text-3xl font-bold text-gray-900 mb-4'>
              {slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
            </h1>
            <p className='text-gray-600 mb-8'>This item could not be found.</p>
            <Link
              href={`/sites/${tenantSlug}/home`}
              className='inline-block bg-black text-white font-bold px-8 py-3 rounded-xl hover:bg-gray-800'
            >
              ← Back to Home
            </Link>
          </div>
        ) : (
          <>
            <section className='relative h-[400px] w-full'>
              <img
                src={foundItem.image || '...'}
                alt={foundItem.title}
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-black/50' />
              <div className='absolute inset-0 flex flex-col items-center justify-center text-center px-4'>
                {foundItem.tagline && (
                  <p className='text-sm font-bold uppercase tracking-widest text-orange-400 mb-2'>
                    {foundItem.tagline}
                  </p>
                )}
                <h1 className='text-4xl md:text-5xl font-extrabold text-white max-w-3xl'>
                  {foundItem.title}
                </h1>
              </div>
            </section>

            <section className='max-w-4xl mx-auto px-6 py-16'>
              {/* ✅ Rich formatted description (ONLY ONCE) */}

              {/* ✅ Rich HTML description */}
              {foundItem.desc && (
                <div
                  className='mb-14 pb-8 border-b border-gray-200 prose prose-lg max-w-none
                    [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:mt-8 [&_h1]:mb-4
                    [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-3
                    [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2
                    [&_p]:text-gray-700 [&_p]:leading-relaxed [&_p]:mb-3
                    [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mb-4
                    [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:mb-4
                    [&_li]:text-gray-700
                    [&_strong]:font-bold [&_strong]:text-gray-900'
                  dangerouslySetInnerHTML={{ __html: foundItem.desc }}
                />
              )}

              {/* Features */}
              {foundItem.features && foundItem.features.length > 0 && (
                <>
                  <h2 className='text-2xl font-bold text-gray-900 mb-6'>
                    What&apos;s Included
                  </h2>
                  <ul className='space-y-3 mb-12'>
                    {foundItem.features.map((f, i) => (
                      <li key={i} className='flex items-start gap-3'>
                        <svg
                          className='w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5'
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
                        <span className='text-gray-700'>{f}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Price */}
              {foundItem.price && (
                <div className='mb-10'>
                  <p className='text-sm font-semibold text-gray-500 uppercase mb-1'>
                    Starting Price
                  </p>
                  <p className='text-3xl font-extrabold text-gray-900'>
                    {foundItem.price}
                  </p>
                </div>
              )}

              {/* CTA Buttons */}
              <div className='flex gap-4'>
                <Link
                  href={`/sites/${tenantSlug}/checkout?item=${slug}`}
                  className='inline-block bg-black text-white font-bold px-8 py-3 rounded-xl hover:bg-gray-800'
                >
                  Buy Now
                </Link>
                <Link
                  href={`/sites/${tenantSlug}/home`}
                  className='inline-block bg-white border border-gray-300 text-gray-900 font-bold px-8 py-3 rounded-xl hover:bg-gray-50'
                >
                  ← Back to Home
                </Link>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Dynamic Footer */}
      {footerSection ? (
        <PuckRender data={{ content: [footerSection], root: { props: {} } }} />
      ) : (
        <footer className='pt-16 pb-8 px-6 bg-[#0F172A] text-white'>
          <div className='max-w-7xl mx-auto text-center'>
            <p className='text-lg font-bold mb-2'>{tenant.name}</p>
            <p className='text-sm text-gray-400'>
              © {new Date().getFullYear()} {tenant.name}. All rights reserved.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
