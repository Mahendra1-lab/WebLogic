import React from 'react';
import './css/frontend.css';
import Header from './components/Header';
import Footer from './components/Footer';

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='frontend-shell'>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
