'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteSite } from './actions';

export default function DeleteButton({
  tenantId,
  siteName,
}: {
  tenantId: string;
  siteName?: string;
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDeleting) return;

    const confirmed = confirm(
      `Kya aap "${siteName || 'ye website'}" ko delete karna chahte hain?`,
    );
    if (!confirmed) return;

    setIsDeleting(true);

    try {
      const formData = new FormData();
      formData.append('tenantId', tenantId);
      await deleteSite(formData);
      router.refresh();
    } catch (error: any) {
      console.error('Delete error:', error);
      alert('Delete failed: ' + error.message);
      setIsDeleting(false);
    }
  };

  return (
    <>
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
          isDeleting
            ? 'bg-red-100 text-red-400 cursor-not-allowed'
            : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100'
        }`}
      >
        {isDeleting ? (
          <span className='flex items-center gap-2'>
            <span className='inline-block w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin'></span>
            Deleting...
          </span>
        ) : (
          'Delete'
        )}
      </button>

      {isDeleting && (
        <div className='fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center'>
          <div className='bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-4 max-w-sm'>
            <div className='relative w-16 h-16'>
              <div className='absolute inset-0 border-4 border-red-200 rounded-full'></div>
              <div className='absolute inset-0 border-4 border-red-600 border-t-transparent rounded-full animate-spin'></div>
              <div className='absolute inset-0 flex items-center justify-center text-2xl'>
                🗑️
              </div>
            </div>
            <h3 className='text-xl font-bold text-gray-900'>
              Deleting Website...
            </h3>
            <p className='text-sm text-gray-500 text-center'>
              "{siteName}" ko delete kiya ja raha hai.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
