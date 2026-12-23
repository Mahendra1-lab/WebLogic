import { ClerkProvider } from '@clerk/nextjs'; // 👈 1. Ye import add kiya hai
import type { Metadata } from 'next';
import Script from 'next/script';

import './globals.css';
import * as fonts from './fonts';

export const metadata: Metadata = {
  title: 'My Website',
  description: 'Created with Next.js and Puck',
};

import './globals.css';
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider afterSignOutUrl='/'>
      <html lang='en' suppressHydrationWarning>
        <head>
          {/* 👇 Ye link aapke saare fonts ko load karega */}
          <link rel='preconnect' href='https://fonts.googleapis.com' />
          <link
            rel='preconnect'
            href='https://fonts.gstatic.com'
            crossOrigin='anonymous'
          />
          <link
            href='https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Roboto:wght@400;700&family=Poppins:wght@400;700&family=Montserrat:wght@400;700&family=Open+Sans:wght@400;700&family=Lato:wght@400;700&family=Nunito:wght@400;700&family=Raleway:wght@400;700&family=DM+Sans:wght@400;700&family=Manrope:wght@400;700&family=Plus+Jakarta+Sans:wght@400;700&family=Outfit:wght@400;700&family=Urbanist:wght@400;700&family=Sora:wght@400;700&family=Space+Grotesk:wght@400;700&family=Rubik:wght@400;700&family=Work+Sans:wght@400;700&family=Figtree:wght@400;700&family=Mulish:wght@400;700&family=Karla:wght@400;700&family=Barlow:wght@400;700&family=Exo+2:wght@400;700&family=Titillium+Web:wght@400;700&family=Josefin+Sans:wght@400;700&family=Quicksand:wght@400;700&family=Comfortaa:wght@400;700&family=Ubuntu:wght@400;700&family=Oswald:wght@400;700&family=Archivo:wght@400;700&family=Public+Sans:wght@400;700&family=Playfair+Display:wght@400;700&family=Merriweather:wght@400;700&family=Lora:wght@400;700&family=Cormorant+Garamond:wght@400;700&family=DM+Serif+Display&family=Libre+Baskerville:wght@400;700&family=Bodoni+Moda:wght@400;700&family=EB+Garamond:wght@400;700&family=Crimson+Text:wght@400;700&family=Spectral:wght@400;700&family=Fraunces:wght@400;700&family=Bitter:wght@400;700&family=Roboto+Slab:wght@400;700&family=Zilla+Slab:wght@400;700&family=Bebas+Neue&family=Anton&family=Righteous&family=Abril+Fatface&family=Permanent+Marker&family=Pacifico&family=Roboto+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700&family=Space+Mono:wght@400;700&family=Fira+Code:wght@400;700&family=Source+Code+Pro:wght@400;700&display=swap'
            rel='stylesheet'
          />

          <link
            href='https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&display=swap'
            rel='stylesheet'
          />
        </head>
        <body suppressHydrationWarning>
          {children}
          <Script src='https://checkout.razorpay.com/v1/checkout.js' />
        </body>
      </html>
    </ClerkProvider>
  );
}
