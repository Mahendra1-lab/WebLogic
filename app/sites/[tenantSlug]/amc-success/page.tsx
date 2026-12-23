'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const params = useSearchParams();
  const bookingId = params.get('bookingId');
  return (
    <div className='max-w-lg mx-auto p-10 text-center'>
      <div className='text-6xl mb-4'>✅</div>
      <h1 className='text-2xl font-bold mb-2'>Booking Confirmed!</h1>
      <p className='text-gray-600'>
        Your Solar AMC is active. Booking ID: <b>{bookingId}</b>
      </p>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessPageInner />
    </Suspense>
  );
}

function SuccessPageInner() {
  return <SuccessContent />;
}
