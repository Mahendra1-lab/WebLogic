'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPageFromTemplate } from './actions';
import Link from 'next/link';

export default function TemplateGallery({
  tenantSlug,
}: {
  tenantSlug: string;
}) {
  const [templates, setTemplates] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState('All Templates');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/templates', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => setTemplates(data));
  }, []);

  const handleUseTemplate = async (templateId: string) => {
    try {
      const { tenantSlug: realSlug, pageSlug } = await createPageFromTemplate(
        tenantSlug,
        templateId,
      );
      // "new" tha to ab real tenant slug mil gaya
      router.push(`/editor/${realSlug}/${pageSlug}`);
    } catch (err) {
      console.error('Failed to create page:', err);
      alert(err instanceof Error ? err.message : 'Page create nahi hua');
    }
  };
  const categories = [
    'All Templates',
    'Online Store',
    'Services',
    'Portfolio',
    'Blog',
    'Scheduling',
  ];

  const filteredTemplates =
    activeCategory === 'All Templates'
      ? templates
      : templates.filter((t) => t.category === activeCategory);

  return (
    <div className='flex h-screen bg-white'>
      {/* LEFT SIDEBAR */}
      <div className='w-64 border-r border-gray-200 p-6 flex flex-col hidden md:flex'>
        <h3 className='text-xs font-bold text-gray-500 uppercase tracking-wider mb-4'>
          Type
        </h3>
        <div className='space-y-3 mb-8'>
          {categories.map((cat) => (
            <label key={cat} className='flex items-center gap-3 cursor-pointer'>
              <input
                type='radio'
                name='category'
                checked={activeCategory === cat}
                onChange={() => setActiveCategory(cat)}
                className='w-4 h-4 text-blue-600'
              />
              <span className='text-sm text-gray-700'>{cat}</span>
            </label>
          ))}
        </div>

        <h3 className='text-xs font-bold text-gray-500 uppercase tracking-wider mb-4'>
          Topic
        </h3>
        <div className='space-y-2 text-sm text-gray-500'>
          <p className='hover:text-black cursor-pointer'>Art & Design</p>
          <p className='hover:text-black cursor-pointer'>Community</p>
          <p className='hover:text-black cursor-pointer'>Education</p>
          <p className='hover:text-black cursor-pointer'>Health & Beauty</p>
          <p className='hover:text-black cursor-pointer'>Travel</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className='flex-1 overflow-y-auto'>
        {/* Top Bar */}
        <div className='flex justify-between items-center p-6 border-b border-gray-200'>
          <div className='flex items-center gap-4'>
            <Link
              href={`/dashboard/${tenantSlug}/pages`}
              className='text-sm font-semibold hover:underline'
            >
              ← BACK
            </Link>
            <h1 className='text-xl font-bold'>Templates</h1>
          </div>
          <Link
            href={`/dashboard/${tenantSlug}/pages`}
            className='text-sm font-semibold hover:underline'
          >
            CANCEL
          </Link>
        </div>

        {/* Templates Grid */}
        <div className='p-8 max-w-7xl mx-auto'>
          <h2 className='text-2xl font-bold mb-6'>
            {activeCategory} ({filteredTemplates.length})
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className='group relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow bg-white'
              >
                {/* Image & Hover Button */}
                <div
                  className='relative aspect-[4/3] overflow-hidden cursor-pointer'
                  onClick={() => handleUseTemplate(template.id)}
                >
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  />
                  {/* Hover Select Button */}
                  <div className='absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                    <button className='bg-white text-black px-6 py-2 rounded-full font-semibold shadow-lg hover:bg-gray-100'>
                      Select Template
                    </button>
                  </div>
                </div>

                {/* Card Footer */}
                <div className='p-4'>
                  <h3 className='font-bold text-gray-900'>{template.name}</h3>
                  <p className='text-sm text-gray-500'>{template.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
