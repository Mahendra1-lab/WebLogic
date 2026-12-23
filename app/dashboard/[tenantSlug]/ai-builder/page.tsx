'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';

export default function AIBuilder({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedPageId, setGeneratedPageId] = useState<string | null>(null);

  const router = useRouter();
  const { tenantSlug } = use(params);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);

    try {
      // 1. AI se JSON mangawo
      const res = await fetch('/api/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const aiData = await res.json();

      // 2. Database me save karo
      const dbRes = await fetch('/api/pages/create-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantSlug, aiData }),
      });

      const data = await dbRes.json();

      if (data.pageId) {
        // ❌ Direct router.push nahi karenge
        // ✅ State me ID save karenge taaki Preview dikha sakein
        setGeneratedPageId(data.pageId);
      } else {
        alert('Page create nahi hua');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // --- LOADING SCREEN ---
  if (loading) {
    return (
      <div className='flex h-[80vh] flex-col items-center justify-center'>
        <div className='w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4'></div>
        <h2 className='text-2xl font-bold text-gray-800'>
          AI is building your website...
        </h2>
        <p className='text-gray-500 mt-2'>
          Generating layout, colors, and content. Please wait.
        </p>
      </div>
    );
  }

  // --- SUCCESS SCREEN (Preview) ---
  if (generatedPageId) {
    return (
      <div className='flex h-[80vh] flex-col items-center justify-center'>
        <div className='text-6xl mb-6'>🎉</div>
        <h2 className='text-3xl font-bold text-gray-800 mb-2'>
          Your Website is Ready!
        </h2>
        <p className='text-gray-500 mb-8'>
          We have successfully generated your website based on your prompt.
        </p>

        <div className='flex gap-4'>
          <button
            onClick={() =>
              router.push(`/editor/${tenantSlug}/${generatedPageId}`)
            }
            className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition'
          >
            Edit in Editor →
          </button>
          <button
            onClick={() => setGeneratedPageId(null)} // Wapas form pe jao
            className='bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition'
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // --- FORM SCREEN ---
  return (
    <div className='max-w-2xl mx-auto mt-20 p-8 bg-white border border-gray-200 rounded-xl shadow-sm'>
      <h1 className='text-2xl font-bold mb-4'>AI Website Builder 🤖</h1>
      <p className='text-gray-500 mb-6'>
        Describe your business, and we will build a website for you.
      </p>

      <textarea
        className='w-full border border-gray-300 p-4 rounded-lg h-32 mb-4 focus:ring-2 focus:ring-blue-500 outline-none'
        placeholder='e.g., A modern coffee shop website with a hero section and menu.'
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        disabled={!prompt}
        className='bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 w-full'
      >
        Generate Website
      </button>
    </div>
  );
}
