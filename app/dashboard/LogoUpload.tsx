'use client';

import { useState } from 'react';

export default function LogoUpload() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  return (
    <div className='mb-4'>
      <label className='block text-sm font-medium mb-1'>
        Website Logo (Optional)
      </label>

      {logoPreview && (
        <div className='mb-3'>
          <img
            src={logoPreview}
            alt='Logo Preview'
            className='h-16 w-auto object-contain border rounded p-1 bg-gray-50'
          />
        </div>
      )}

      <label className='flex items-center justify-center w-full px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition'>
        <span className='text-sm text-gray-600 font-medium'>
          {logoPreview ? 'Change Logo' : '📁 Choose Logo from Computer'}
        </span>
        <input
          type='file'
          accept='image/*'
          className='hidden'
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              if (file.size > 2 * 1024 * 1024) {
                alert('Logo 2MB se chota hona chahiye!');
                return;
              }
              const reader = new FileReader();
              reader.onloadend = () => {
                setLogoPreview(reader.result as string);
              };
              reader.readAsDataURL(file);
            }
          }}
        />
      </label>

      {/* Hidden input jo form ke sath submit hoga */}
      <input type='hidden' name='logo' value={logoPreview || ''} />
    </div>
  );
}
