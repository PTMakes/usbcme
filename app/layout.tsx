import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://usbcme.com'),
  title: {
    default: 'USB-C Me - USB Specs and more | usbcme.com',
    template: '%s | USB-C Me',
  },
  description:
    'Full reference sheet of all USB connectors, pinouts, data protocols, alternate modes, and power delivery standards.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'USB-C Me - USB Specs and more',
    description:
      'Full reference sheet of all USB connectors, pinouts, data protocols, alternate modes, and power delivery standards.',
    url: 'https://usbcme.com',
    siteName: 'USB-C Me',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'USB-C Me - USB Specs and more',
    description:
      'Full reference sheet of all USB connectors, pinouts, data protocols, alternate modes, and power delivery standards.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
