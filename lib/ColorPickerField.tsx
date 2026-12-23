'use client';

import React from 'react';

export default function ColorPickerField({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className='flex items-center gap-3 w-full'>
      {/* Color Wheel / Plate */}
      <input
        type='color'
        value={value || '#ffffff'}
        onChange={(e) => onChange(e.target.value)}
        className='w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0'
        style={{ padding: 0 }}
      />
      {/* Hex Code Input */}
      <input
        type='text'
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder='#ffffff'
        className='flex-1 border p-2 rounded text-sm outline-none focus:border-blue-500'
      />
    </div>
  );
}
