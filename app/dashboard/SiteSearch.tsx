'use client';

import { useState, useMemo } from 'react';
import SiteCardActions from './SiteCardActions';

type Site = {
  id: string;
  name: string;
  slug: string;
  pages: { id: string }[];
};

export default function SiteSearch({ sites }: { sites: Site[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return sites;
    const q = query.toLowerCase();
    return sites.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q),
    );
  }, [query, sites]);

  return (
    <div>
      {/* Search bar */}
      <div className='mb-4 relative'>
        <svg
          className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
          />
        </svg>
        <input
          type='text'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Search sites by name or subdomain...'
          className='w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition'
        />
      </div>

      {filtered.length === 0 ? (
        <div className='bg-white rounded-2xl p-12 border-2 border-dashed border-slate-200 text-center'>
          <p className='text-slate-500 text-sm'>
            No sites match &quot;{query}&quot;
          </p>
        </div>
      ) : (
        <div className='space-y-4'>
          {filtered.map((site) => (
            <div
              key={site.id}
              id={`site-card-${site.id}`}
              className='group relative bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all'
            >
              <div className='absolute left-0 top-4 bottom-4 w-1 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity' />

              <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
                <div className='flex items-center gap-4 flex-1 min-w-0'>
                  <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg flex-shrink-0 shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform'>
                    {site.name?.charAt(0).toUpperCase() || 'S'}
                  </div>
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2.5 flex-wrap'>
                      <h3 className='text-base font-extrabold text-slate-900 truncate'>
                        {site.name}
                      </h3>
                      <span className='inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200'>
                        <span className='w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse' />
                        Live
                      </span>
                    </div>
                    <a
                      href={`http://${site.slug}.localhost:3000`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 text-xs font-semibold hover:underline inline-flex items-center gap-1 mt-1'
                    >
                      {site.slug}.localhost:3000
                      <svg
                        className='w-3 h-3'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M7 17L17 7M7 7h10v10'
                        />
                      </svg>
                    </a>
                    <p className='text-[11px] text-slate-400 mt-0.5 font-medium'>
                      {site.pages?.length || 0} pages configured
                    </p>
                  </div>
                </div>
                <SiteCardActions siteId={site.id} slug={site.slug} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
