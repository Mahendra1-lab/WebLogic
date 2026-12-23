import { SignIn } from '@clerk/nextjs';
import { Suspense } from 'react';

export default function Page() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <Suspense
        fallback={<div className='text-gray-500'>Loading sign in...</div>}
      >
        <SignIn fallbackRedirectUrl='/dashboard' />
      </Suspense>
    </div>
  );
}
