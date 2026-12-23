// app/fonts.ts
import {
  Inter,
  Roboto,
  Poppins,
  Montserrat,
  DM_Sans,
  Oswald,
  Raleway,
  Open_Sans,
  Space_Grotesk,
  Playfair_Display,
  Merriweather,
  Lora,
  Bebas_Neue,
  Anton,
  Pacifico,
  Caveat,
} from 'next/font/google';

export const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const roboto = Roboto({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
});
export const poppins = Poppins({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});
export const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});
export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});
export const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' });
export const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
});
export const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
});
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});
export const merriweather = Merriweather({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-merriweather',
});
export const lora = Lora({ subsets: ['latin'], variable: '--font-lora' });

export const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
});
export const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});

export const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pacifico',
});
export const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
