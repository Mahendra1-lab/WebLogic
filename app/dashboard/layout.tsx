export const instant = false;

import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import '../globals.css';
import { ThemeProvider } from './ThemeContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <div className='flex h-screen bg-[#f5f5f5] text-black font-sans'>
        {/* SQUARESPACE STYLE DARK SIDEBAR */}
        <aside className='w-[72px] bg-[#1a1a1a] flex flex-col items-center py-4 border-r border-gray-800 z-50'>
          {/* Logo / Top Icon */}
          <div className='w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold mb-8'>
            M
          </div>

          {/* Navigation Icons */}
          <nav className='flex flex-col gap-6 flex-grow'>
            <Link
              href='/dashboard'
              className='text-gray-400 hover:text-white transition'
              title='Home'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
                />
              </svg>
            </Link>
            <Link
              href='#'
              className='text-gray-400 hover:text-white transition'
              title='Pages'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                />
              </svg>
            </Link>
            <Link
              href='#'
              className='text-gray-400 hover:text-white transition'
              title='Analytics'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                />
              </svg>
            </Link>
          </nav>

          {/* Bottom Profile */}
          <div className='mt-auto'>
            <UserButton />
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className='flex-1 overflow-y-auto'>{children}</main>
      </div>
    </ThemeProvider>
  );
}
