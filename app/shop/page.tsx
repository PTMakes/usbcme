import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Upcoming shop for custom, spec-compliant USB-C to legacy and specialty adapters.',
  alternates: { canonical: '/shop' },
};

export default function ShopPage() {
  return (
    <main className="max-w-8xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-lg font-bold tracking-[3px] text-accent uppercase">Shop</h1>
      <div className="bg-card rounded-lg p-6 max-w-2xl space-y-4">
        <p className="text-data font-semibold text-main">Custom USB-C adapters — coming soon.</p>
        <p className="text-sm text-soft leading-relaxed">
          We&apos;re designing small-batch, high-quality USB-C to legacy and specialty adapters built to spec
          (with proper CC resistors, PD negotiation, and verified pinouts).
        </p>
        <p className="text-sm text-subtitle leading-relaxed">
          Have a hard-to-find connector you&apos;d like to see adapted to USB-C? Send a suggestion to{' '}
          <a href="mailto:usbcme@usbcme.com" className="text-accent hover:underline">
            usbcme@usbcme.com
          </a>
          , or browse the{' '}
          <Link href="/" className="text-accent hover:underline">
            USB Standards reference
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
