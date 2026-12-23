'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteSite } from './actions';

export default function SiteCardActions({
  siteId,
  slug,
}: {
  siteId: string;
  slug: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDeleting(true);

    // Card ko fade out karne ke liye event dispatch karo
    const card = document.getElementById(`site-card-${siteId}`);
    if (card) {
      card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.96) translateY(8px)';
    }

    // 350ms wait karo taaki animation dikhe, phir delete
    await new Promise((r) => setTimeout(r, 350));

    const formData = new FormData();
    formData.append('tenantId', siteId);
    await deleteSite(formData);
  };

  return (
    <div className='flex gap-2 w-full md:w-auto items-center flex-wrap'>
      <Link
        href={`/dashboard/${slug}/pages`}
        className='flex-1 md:flex-none text-center bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-100 border border-blue-100 transition'
      >
        Manage Pages
      </Link>
      <Link
        href={`/dashboard/${slug}/settings`}
        className='flex-1 md:flex-none text-center bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-100 border border-slate-200 transition'
      >
        Settings
      </Link>

      {confirming ? (
        <div className='flex gap-1'>
          <button
            type='button'
            disabled={deleting}
            onClick={(e) =>
              handleDelete(e as unknown as React.FormEvent<HTMLFormElement>)
            }
            className='inline-flex items-center gap-1.5 bg-red-600 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-red-700 transition disabled:opacity-70 disabled:cursor-not-allowed'
          >
            {deleting ? (
              <>
                <span className='w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin' />
                Deleting...
              </>
            ) : (
              'Confirm'
            )}
          </button>
          <button
            type='button'
            disabled={deleting}
            onClick={() => setConfirming(false)}
            className='bg-slate-100 text-slate-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 transition disabled:opacity-50'
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={() => setConfirming(true)}
          className='bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-100 border border-red-100 transition'
        >
          Delete
        </button>
      )}
    </div>
  );
}
