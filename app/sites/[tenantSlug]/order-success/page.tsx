'use client';
import { useSearchParams, useParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';

function OrderSuccessContent() {
  const params = useSearchParams();
  const routeParams = useParams();
  const tenantSlug = routeParams?.tenantSlug as string;
  const orderId = params.get('orderId');

  return (
    <div className='max-w-lg mx-auto p-10 text-center'>
      <div className='text-6xl mb-4'>✅</div>
      <h1 className='text-2xl font-bold mb-2'>Order Confirmed!</h1>
      <p className='text-gray-600 mb-6'>
        Your order has been placed. Order ID: <b>{orderId?.slice(0, 8)}</b>
      </p>
      <Link
        href={`/sites/${tenantSlug}/home`}
        className='inline-block bg-black text-white px-6 py-3 rounded-lg font-bold'
      >
        Continue Shopping
      </Link>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
