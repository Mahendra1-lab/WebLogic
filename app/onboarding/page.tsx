'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const TOPICS = [
  {
    name: 'Photography',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Design',
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Education',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Consulting',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Art',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Health',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Marketing',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Technology',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop',
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[1]); // Default Design
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = TOPICS.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className='flex h-screen w-full bg-white font-sans text-black overflow-hidden'>
      {/* LEFT SIDE (Content) */}
      <div className='w-full md:w-[55%] flex flex-col justify-between p-8 md:p-16 relative z-10 bg-white'>
        {/* Header */}
        <div className='flex justify-between items-center'>
          {/* Logo text simulating Squarespace */}
          <div className='flex items-center gap-2 font-bold text-xl tracking-widest'>
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M12 2L2 7V17L12 22L22 17V7L12 2Z'
                stroke='black'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            MYPLATFORM
          </div>
          <button
            onClick={() => router.push('/dashboard')}
            className='text-xs font-bold tracking-wider hover:underline'
          >
            I'M JUST BROWSING
          </button>
        </div>

        {/* Main Content */}
        <div className='max-w-lg mt-12 md:mt-0'>
          <h1 className='text-4xl font-medium mb-3'>What's your site about?</h1>
          <p className='text-gray-500 mb-8'>
            We'll tailor content and advice to your site needs.
          </p>

          {/* Search Box */}
          <div className='relative mb-6'>
            <svg
              className='w-5 h-5 absolute left-3 top-3 text-gray-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
              />
            </svg>
            <input
              type='text'
              placeholder='Search for your site topic'
              className='w-full bg-gray-50 border-b border-gray-300 py-3 pl-10 pr-4 focus:outline-none focus:border-black transition-colors'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Topics List */}
          <div className='h-64 overflow-y-auto pr-2'>
            <p className='text-xs text-gray-400 font-semibold mb-2 uppercase tracking-wide'>
              Popular Topics
            </p>
            {filteredTopics.map((topic) => (
              <div
                key={topic.name}
                onMouseEnter={() => setSelectedTopic(topic)}
                onClick={() => setSelectedTopic(topic)}
                className={`py-2 px-3 cursor-pointer text-sm transition-colors ${
                  selectedTopic.name === topic.name
                    ? 'bg-gray-100 font-medium'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                {topic.name}
              </div>
            ))}
            {filteredTopics.length === 0 && (
              <p className='text-sm text-gray-500 py-2'>No topics found.</p>
            )}
          </div>
        </div>

        {/* Footer / Next Button */}
        <div className='flex justify-end mt-8'>
          <button
            onClick={() => router.push('/dashboard')}
            className='bg-black text-white px-10 py-3 text-sm font-medium hover:bg-gray-800 transition-colors'
          >
            NEXT
          </button>
        </div>
      </div>

      {/* RIGHT SIDE (Image) */}
      <div className='hidden md:block w-[45%] h-full relative'>
        <img
          src={selectedTopic.image}
          alt={selectedTopic.name}
          className='w-full h-full object-cover transition-opacity duration-500 ease-in-out'
        />
        <div className='absolute inset-0 bg-black/5'></div>
      </div>
    </div>
  );
}
