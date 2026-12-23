'use client';

import { useState } from 'react';
import { useCart } from '@/app/[tenantSlug]/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import LocationPicker from './LocationPicker';

export default function CheckoutClient({ tenantSlug }: { tenantSlug: string }) {
  const { cart, cartTotal, clearCart } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  // 👇 Map se aaya address dikhane ke liye sirf ek hi baar define karein
  const [mapAddress, setMapAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantSlug: tenantSlug,
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          address: formData.address || mapAddress,
          items: cart,
          totalAmount: cartTotal,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Something went wrong');

      clearCart();
      router.push(`/success`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-gray-50'>
        <h1 className='text-2xl font-bold mb-4'>Your cart is empty</h1>
        <Link href={`/`} className='text-blue-600 hover:underline'>
          Go back to store
        </Link>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden'>
        <div className='p-8'>
          <h2 className='text-3xl font-extrabold text-gray-900 mb-8 text-center'>
            Checkout
          </h2>

          {error && (
            <div className='bg-red-50 text-red-500 p-4 rounded-lg mb-6 border border-red-200'>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Full Name
              </label>
              <input
                type='text'
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className='block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-black focus:border-black outline-none'
                placeholder='John Doe'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Email Address
              </label>
              <input
                type='email'
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className='block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-black focus:border-black outline-none'
                placeholder='john@example.com'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Phone Number
              </label>
              <input
                type='tel'
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className='block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-black focus:border-black outline-none'
                placeholder='+91 98765 43210'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Delivery Address
              </label>
              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className='block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-black focus:border-black outline-none'
                placeholder='House No, Street, City, Pincode'
              />

              <div className='mt-4'>
                <p className='text-sm text-gray-500 mb-2'>
                  Or pick your exact location from map:
                </p>
                <LocationPicker
                  onAddressSelect={(address) => {
                    setMapAddress(address);
                    setFormData((prev) => ({ ...prev, address: address }));
                  }}
                />
              </div>
            </div>

            <div className='bg-gray-50 p-6 rounded-lg mt-8 border border-gray-200'>
              <h3 className='font-bold text-lg mb-4 text-gray-900'>
                Order Summary
              </h3>
              <div className='space-y-3'>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className='flex justify-between text-sm text-gray-700'
                  >
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className='border-t border-gray-300 pt-3 mt-3 flex justify-between font-bold text-lg text-gray-900'>
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className='bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6'>
              <h3 className='font-bold text-blue-900 mb-2'>Payment Method</h3>
              <div className='flex items-center gap-2'>
                <input
                  type='radio'
                  checked
                  readOnly
                  className='w-4 h-4 text-black'
                />
                <span className='text-gray-800 font-medium'>
                  Cash on Delivery (COD)
                </span>
              </div>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full bg-black text-white py-4 px-4 rounded-md hover:bg-gray-800 transition font-bold text-lg disabled:opacity-50'
            >
              {isLoading ? 'Processing...' : 'Place Order (COD)'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
