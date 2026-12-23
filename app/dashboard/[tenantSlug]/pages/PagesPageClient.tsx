'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createPage, deletePage } from './actions';

export default function PagesPageClient({
  tenant,
  tenantSlug,
}: {
  tenant: any;
  tenantSlug: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ Safety guard: tenant undefined hone par crash na ho
  if (!tenant) {
    return (
      <div className='min-h-screen bg-[#0a0f1c] text-white flex items-center justify-center'>
        <p className='text-gray-400'>Tenant not found.</p>
      </div>
    );
  }

  const totalPages = tenant.pages?.length || 0;
  const publishedPages =
    tenant.pages?.filter((p: any) => p.status === 'PUBLISHED').length || 0;
  const draftPages = totalPages - publishedPages;

  const handleCreate = async (formData: FormData) => {
    setError(null);
    setLoading(true);
    try {
      await createPage(formData);
    } catch (err: any) {
      setError(err.message || 'Failed to create page');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-[#0a0f1c] text-white p-6 md:p-10'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8'>
          <div>
            <Link
              href={`/dashboard`}
              className='text-blue-400 text-sm hover:underline inline-flex items-center gap-1'
            >
              ← Back to Dashboard
            </Link>
            <h1 className='text-4xl font-extrabold mt-2 tracking-tight'>
              Pages for {tenant.name}
            </h1>
            <p className='text-gray-400 mt-1'>
              Manage all pages of your website
            </p>
          </div>

          <a
            href={`http://${tenantSlug}.localhost:3000`}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2.5 rounded-xl font-semibold transition'
          >
            View Live ↗
          </a>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8'>
          <div className='bg-[#111827] border border-gray-800 rounded-2xl p-5'>
            <p className='text-gray-400 text-sm font-medium'>Total Pages</p>
            <p className='text-3xl font-extrabold mt-1'>{totalPages}</p>
          </div>
          <div className='bg-[#111827] border border-gray-800 rounded-2xl p-5'>
            <p className='text-gray-400 text-sm font-medium'>Published</p>
            <p className='text-3xl font-extrabold mt-1 text-green-400'>
              {publishedPages}
            </p>
          </div>
          <div className='bg-[#111827] border border-gray-800 rounded-2xl p-5'>
            <p className='text-gray-400 text-sm font-medium'>Drafts</p>
            <p className='text-3xl font-extrabold mt-1 text-yellow-400'>
              {draftPages}
            </p>
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Left: Pages List */}
          <div className='lg:col-span-2'>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-xl font-bold'>Your Pages</h2>
              <span className='text-sm text-gray-400'>
                {totalPages} {totalPages === 1 ? 'page' : 'pages'}
              </span>
            </div>

            {tenant.pages.length === 0 ? (
              <div className='bg-[#111827] border-2 border-dashed border-gray-800 rounded-2xl p-12 text-center'>
                <div className='text-5xl mb-4'>📄</div>
                <h3 className='text-lg font-bold mb-1'>No pages yet</h3>
                <p className='text-gray-400 text-sm'>
                  Right side se apna pehla page add karein!
                </p>
              </div>
            ) : (
              <div className='grid gap-4'>
                {tenant.pages.map((page: any) => (
                  <div
                    key={page.id}
                    className='bg-[#111827] border border-gray-800 rounded-2xl p-5 hover:border-blue-500/50 transition group'
                  >
                    <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
                      <div className='flex items-start gap-4 flex-1 min-w-0'>
                        <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0'>
                          {page.title?.charAt(0).toUpperCase() || 'P'}
                        </div>
                        <div className='min-w-0 flex-1'>
                          <div className='flex items-center gap-2'>
                            <h3 className='text-lg font-bold truncate'>
                              {page.title}
                            </h3>
                            {page.slug === 'home' && (
                              <span className='text-xs font-semibold bg-blue-600 px-2 py-0.5 rounded-full'>
                                Home
                              </span>
                            )}
                            <span
                              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                page.status === 'PUBLISHED'
                                  ? 'bg-green-500/20 text-green-400'
                                  : 'bg-yellow-500/20 text-yellow-400'
                              }`}
                            >
                              {page.status === 'PUBLISHED' ? 'Live' : 'Draft'}
                            </span>
                          </div>
                          <p className='text-blue-400 text-sm mt-1'>
                            /{page.slug}
                          </p>
                        </div>
                      </div>

                      <div className='flex gap-2 w-full md:w-auto'>
                        <Link
                          href={`/editor/${tenantSlug}/${page.slug}`}
                          className='flex-1 md:flex-none text-center bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-semibold transition'
                        >
                          ✏️ Edit
                        </Link>

                        {page.slug !== 'home' && (
                          <form action={deletePage}>
                            <input
                              type='hidden'
                              name='pageId'
                              value={page.id}
                            />
                            <input
                              type='hidden'
                              name='tenantSlug'
                              value={tenantSlug}
                            />
                            <button
                              type='submit'
                              className='bg-red-500/20 text-red-400 hover:bg-red-500/30 px-4 py-2 rounded-lg text-sm font-semibold transition'
                            >
                              🗑️
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Add New Page */}
          <div className='lg:col-span-1'>
            <div className='bg-[#111827] border border-gray-800 rounded-2xl p-6 sticky top-6'>
              <h2 className='text-xl font-bold mb-1'>Add New Page</h2>
              <p className='text-gray-400 text-sm mb-6'>
                Create a new page for your website
              </p>

              {error && (
                <div className='mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm'>
                  {error}
                </div>
              )}

              <form action={handleCreate} className='space-y-4'>
                <input type='hidden' name='tenantSlug' value={tenantSlug} />

                <div>
                  <label className='block text-sm font-medium mb-2'>
                    Page Title
                  </label>
                  <input
                    type='text'
                    name='title'
                    placeholder='About Us'
                    required
                    className='w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium mb-2'>
                    URL Slug
                  </label>
                  <input
                    type='text'
                    name='slug'
                    placeholder='about'
                    required
                    className='w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium mb-2'>
                    Choose Template
                  </label>
                  <select
                    name='template'
                    className='w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition'
                  >
                    <option value='blank'>Blank Canvas</option>
                    <option value='about'>About Us</option>
                    <option value='contact'>Contact Us</option>
                    <option value='services'>Services</option>
                  </select>
                </div>

                <button
                  type='submit'
                  disabled={loading}
                  className='w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition disabled:opacity-50'
                >
                  {loading ? 'Creating...' : '+ Create Page'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
