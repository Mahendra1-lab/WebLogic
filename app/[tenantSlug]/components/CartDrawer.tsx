'use client';

import { useState } from 'react';
import { useCart } from '@/app/[tenantSlug]/context/CartContext';
import Link from 'next/link';

export default function CartDrawer({ tenantSlug }: { tenantSlug: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, removeFromCart, cartTotal, addToCart } = useCart();

  // Total items calculate karne ke liye
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* 👇 Floating Cart Button (Hamesha screen par dikhega) */}
      <button
        onClick={() => setIsOpen(true)}
        className='fixed bottom-6 right-6 bg-black text-white p-4 rounded-full shadow-xl hover:bg-gray-800 transition z-40 flex items-center gap-2'
      >
        <span className='text-xl'>🛒</span>
        <span className='font-bold'>{totalItems}</span>
      </button>

      {/* 👇 Overlay (Black background jab cart khulega) */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black/50 z-40'
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 👇 Cart Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex flex-col h-full'>
          {/* Header */}
          <div className='flex justify-between items-center p-6 border-b'>
            <h2 className='text-2xl font-bold'>Your Cart</h2>
            <button
              onClick={() => setIsOpen(false)}
              className='text-gray-500 hover:text-black text-2xl font-bold'
            >
              &times;
            </button>
          </div>

          {/* Cart Items List */}
          <div className='flex-1 overflow-y-auto p-6'>
            {cart.length === 0 ? (
              <div className='text-center text-gray-500 mt-10'>
                <p className='text-4xl mb-4'>🛒</p>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <div className='flex flex-col gap-6'>
                {cart.map((item) => (
                  <div key={item.id} className='flex gap-4 border-b pb-4'>
                    <img
                      src={item.imageUrl || '/placeholder.jpg'}
                      alt={item.name}
                      className='w-20 h-20 object-cover rounded-md'
                    />
                    <div className='flex-1'>
                      <h3 className='font-semibold text-sm'>{item.name}</h3>
                      <p className='text-gray-600 font-bold mt-1'>
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls */}
                      <div className='flex items-center gap-2 mt-2'>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className='w-6 h-6 border rounded flex items-center justify-center hover:bg-gray-100'
                        >
                          -
                        </button>
                        <span className='text-sm font-semibold'>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addToCart({ ...item, quantity: 1 })}
                          className='w-6 h-6 border rounded flex items-center justify-center hover:bg-gray-100'
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className='text-red-500 text-sm hover:underline self-start'
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer / Checkout Button */}
          {cart.length > 0 && (
            <div className='p-6 border-t bg-gray-50'>
              <div className='flex justify-between items-center mb-4 text-lg font-bold'>
                <span>Total:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <Link
                href={`/sites/${tenantSlug}/checkout`}
                className='block w-full text-center bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition'
                onClick={() => setIsOpen(false)}
              >
                Proceed to Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
