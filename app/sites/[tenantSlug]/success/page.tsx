'use client'; // 👈 Yeh sabse upar hona chahiye

import { useEffect } from 'react';
import { useCart } from '@/app/[tenantSlug]/context/CartContext';
import Link from 'next/link';

export default function SuccessPage() {
  const { clearCart } = useCart();

  // 👇 Success page khulte hi cart clear karein
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='text-center bg-white p-12 rounded-xl shadow-lg'>
        <div className='text-6xl mb-4'>🎉</div>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>
          Order Successful!
        </h1>
        <p className='text-gray-600 mb-8'>
          Thank you for your purchase. We have received your order.
        </p>
        <Link
          href='/'
          className='bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition'
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
