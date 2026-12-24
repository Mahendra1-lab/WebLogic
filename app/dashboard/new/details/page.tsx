'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createSite } from '../actions';

function SiteDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template');
  const topic = searchParams.get('topic');

  const [siteName, setSiteName] = useState(
    topic ? `${topic} Brand` : 'My Awesome Brand',
  );
  const [siteSlug, setSiteSlug] = useState(
    topic ? `${topic.toLowerCase()}-brand` : 'my-brand',
  );
  const [isLoading, setIsLoading] = useState(false);
  const [navbarColor, setNavbarColor] = useState('#111827');
  const [navTextColor, setNavTextColor] = useState('#ffffff');

  const handleFinish = async () => {
    if (!siteName || !siteSlug) return alert('Please fill site name and URL');
    setIsLoading(true);

    const cleanSlug = siteSlug.toLowerCase().replace(/[^a-z0-9-]/g, '');

    const formData = new FormData();
    formData.append('name', siteName);
    formData.append('slug', cleanSlug);
    formData.append('navbarColor', navbarColor);
    formData.append('navTextColor', navTextColor);

    const fileInput = document.querySelector(
      'input[name="logoFile"]',
    ) as HTMLInputElement;
    if (fileInput?.files?.[0]) {
      formData.append('logoFile', fileInput.files[0]);
    }

    if (templateId) {
      formData.append('template', templateId);
    }

    try {
      await createSite(formData);
      router.push('/dashboard');
    } catch (error: any) {
      alert(error.message || 'Error creating site.');
      setIsLoading(false);
    }
  };

  return (
    <div className='flex h-screen w-full bg-white font-sans text-black items-center justify-center'>
      <div className='max-w-md w-full p-10 border rounded-xl shadow-lg'>
        <h1 className='text-3xl font-bold mb-2'>Final Details</h1>
        <p className='text-gray-500 mb-8'>
          Give your new website a name and URL.
        </p>

        <div className='flex flex-col gap-6'>
          {/* Website Name */}
          <div>
            <label className='text-sm font-semibold text-gray-600'>
              Website Name
            </label>
            <input
              type='text'
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder='My Awesome Brand'
              className='w-full border p-3 rounded mt-1'
            />
          </div>

          {/* Subdomain / Site Path */}
          <div>
            <label className='text-sm font-semibold text-gray-600'>
              Site URL
            </label>
            <div className='flex items-center mt-1'>
              <span className='bg-gray-100 border border-r-0 p-3 rounded-l text-sm text-gray-600 whitespace-nowrap'>
                /sites/
              </span>
              <input
                type='text'
                value={siteSlug}
                onChange={(e) => setSiteSlug(e.target.value)}
                placeholder='my-brand'
                className='w-full border p-3'
              />
              <span className='bg-gray-100 border border-l-0 p-3 rounded-r text-sm text-gray-600 whitespace-nowrap'>
                /home
              </span>
            </div>
            <p className='text-xs text-gray-400 mt-1.5'>
              Your site will be live at{' '}
              <span className='font-mono text-gray-600'>
                weblogic-ymhx.onrender.com/sites/{siteSlug || 'your-site'}/home
              </span>
            </p>
          </div>

          {/* Logo Upload */}
          <div className='mb-2'>
            <label className='block text-sm font-bold mb-2'>
              Website Logo (Optional)
            </label>
            <input
              type='file'
              name='logoFile'
              accept='image/*'
              className='w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black bg-gray-50'
            />
            <p className='text-xs text-gray-500 mt-1'>
              PNG ya JPG upload karein (Max 2MB).
            </p>
          </div>

          {/* Navbar Background Color */}
          <div>
            <label className='block text-sm font-bold mb-2'>
              Navbar Background Color
            </label>
            <input
              type='color'
              value={navbarColor}
              onChange={(e) => setNavbarColor(e.target.value)}
              className='w-full h-12 p-1 border rounded cursor-pointer'
            />
          </div>

          {/* Navbar Text Color */}
          <div>
            <label className='block text-sm font-bold mb-2'>
              Navbar Text Color
            </label>
            <input
              type='color'
              value={navTextColor}
              onChange={(e) => setNavTextColor(e.target.value)}
              className='w-full h-12 p-1 border rounded cursor-pointer'
            />
          </div>

          {/* Buttons */}
          <div className='flex gap-4 mt-4'>
            <button
              onClick={() => router.back()}
              className='w-1/3 py-3 bg-white border font-medium rounded hover:bg-gray-50'
            >
              BACK
            </button>
            <button
              type='button'
              onClick={handleFinish}
              disabled={isLoading}
              className='w-2/3 py-3 bg-black text-white font-medium rounded hover:bg-gray-800 disabled:opacity-50'
            >
              {isLoading ? 'Creating...' : 'PUBLISH SITE'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SiteDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className='flex items-center justify-center h-screen'>
          Loading...
        </div>
      }
    >
      <SiteDetailsContent />
    </Suspense>
  );
}
