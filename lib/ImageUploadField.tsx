'use client';

import { useState } from 'react';

// Ye custom component Puck ke andar use hoga
export default function ImageUploadField({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        onChange(data.url); // Naya image URL set karein
      } else {
        alert('Upload failed');
      }
    } catch (err) {
      alert('Error uploading image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className='flex flex-col gap-2'>
      {/* URL Input */}
      <input
        type='text'
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder='https://... ya image upload karein'
        className='border p-2 rounded text-sm'
      />

      {/* Upload Button */}
      <div className='relative border-2 border-dashed border-gray-300 rounded p-4 text-center hover:bg-gray-50 cursor-pointer'>
        <input
          type='file'
          accept='image/*'
          onChange={handleFileChange}
          className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
        />
        <span className='text-sm text-gray-500 font-medium'>
          {uploading ? 'Uploading...' : '📁 Choose Image from Computer'}
        </span>
      </div>

      {/* Image Pre view */}
      {value && (
        <div className='mt-2 relative'>
          <img
            src={value}
            alt='Preview'
            className='w-full h-32 object-cover rounded border'
          />
          <button
            type='button'
            onClick={() => onChange('')}
            className='absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded'
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
