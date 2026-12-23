'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Fake Template Data
const TEMPLATES = [
  {
    id: 't1',
    name: 'Colette Noll',
    type: 'Portfolio',
    img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
  },
  {
    id: 't2',
    name: 'Aue Sobol',
    type: 'Portfolio',
    img: 'https://images.unsplash.com/photo-1521673252667-e05da380b252?w=600&q=80',
  },
  {
    id: 't3',
    name: 'BBQ Sauce',
    type: 'Online Store',
    img: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=600&q=80',
  },

  {
    id: 't7',
    name: 'Minimalist Portfolio',
    type: 'Portfolio',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
  },
  {
    id: 't8',
    name: 'Bold E-commerce',
    type: 'Online Store',
    img: 'https://images.unsplash.com/photo-1607602132700-068258431c6c?w=600&q=80',
  },
  {
    id: 't9',
    name: 'Luxury Restaurant',
    type: 'Services',
    img: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80',
  },

  // ... baaki templates ...
];

const CATEGORIES = [
  'All Templates',
  'Online Store',
  'Portfolio',
  'Services',
  'Blog',
  'Scheduling',
];

export default function TemplateGallery() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All Templates');

  // Filter templates based on category
  const filteredTemplates =
    selectedCategory === 'All Templates'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.type === selectedCategory);

  const handleSelectTemplate = (templateId: string) => {
    // Yahan hum template ID ko URL mein pass karenge taaki next page usko utha sake
    router.push(`/dashboard/new/details?template=${templateId}`);
  };

  return (
    <div className='flex h-screen w-full bg-white font-sans text-black overflow-hidden fixed inset-0 z-[100]'>
      {/* SIDEBAR FILTERS */}
      <div className='w-64 border-r p-8 overflow-y-auto bg-gray-50 hidden md:block'>
        <h2 className='text-xs font-bold text-gray-400 uppercase tracking-wider mb-4'>
          Type
        </h2>
        <div className='flex flex-col gap-3 mb-10'>
          {CATEGORIES.map((cat) => (
            <label key={cat} className='flex items-center gap-3 cursor-pointer'>
              <input
                type='radio'
                name='category'
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
                className='w-4 h-4 accent-black'
              />
              <span className='text-sm font-medium text-gray-700'>{cat}</span>
            </label>
          ))}
        </div>

        <h2 className='text-xs font-bold text-gray-400 uppercase tracking-wider mb-4'>
          Topic
        </h2>
        <div className='flex flex-col gap-2 text-sm text-gray-500'>
          <span className='hover:text-black cursor-pointer'>Art & Design</span>
          <span className='hover:text-black cursor-pointer'>Community</span>
          <span className='hover:text-black cursor-pointer'>Education</span>
          <span className='hover:text-black cursor-pointer'>
            Health & Beauty
          </span>
          <span className='hover:text-black cursor-pointer'>Travel</span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className='flex-1 flex flex-col overflow-y-auto'>
        {/* Header */}
        <div className='p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10'>
          <div className='flex items-center gap-4'>
            <button
              onClick={() => router.back()}
              className='text-sm font-bold hover:underline'
            >
              ← BACK
            </button>
            <h1 className='text-xl font-bold'>Templates</h1>
          </div>
          <button
            onClick={() => router.push('/dashboard')}
            className='text-sm font-bold hover:underline'
          >
            CANCEL
          </button>
        </div>

        {/* Template Grid */}
        <div className='p-10 max-w-7xl mx-auto w-full'>
          <h2 className='text-2xl font-bold mb-8'>
            {selectedCategory} ({filteredTemplates.length})
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleSelectTemplate(template.id)}
                className='group cursor-pointer rounded-lg overflow-hidden border hover:shadow-xl transition-all duration-300'
              >
                <div className='aspect-[4/3] overflow-hidden bg-gray-200 relative'>
                  <img
                    src={template.img}
                    alt={template.name}
                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  />
                  <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center'>
                    <span className='bg-white text-black px-6 py-2 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg'>
                      Select Template
                    </span>
                  </div>
                </div>
                <div className='p-4 bg-white'>
                  <h3 className='font-bold text-lg'>{template.name}</h3>
                  <p className='text-gray-500 text-sm'>{template.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
