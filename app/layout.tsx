'use client';

import { Playfair_Display, Montserrat, Great_Vibes } from 'next/font/google';
import "./globals.css";
import { useLenis } from '@/lib/useLenis';
import { useGSAP } from '@/lib/gsap';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
});

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-great-vibes',
  display: 'swap',
  preload: true,
});

function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  useGSAP();
  useLenis();

  return children;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Steakhouse - Premium Luxury Dining | Mumbai</title>
        <meta name="description" content="Experience the finest cuts of premium beef, expertly prepared and served in an atmosphere of refined elegance. Mumbai's premier steakhouse." />
        <meta name="keywords" content="steakhouse, premium dining, luxury restaurant, fine dining, steak, beef, Mumbai restaurant, best steakhouse Mumbai" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#C6A46C" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body
        className={`${playfair.variable} ${montserrat.variable} ${greatVibes.variable} antialiased`}
      >
        <Navbar />
        <RootLayoutClient>{children}</RootLayoutClient>
        <Footer />
      </body>
    </html>
  );
}
