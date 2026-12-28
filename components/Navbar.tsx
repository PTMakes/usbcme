'use client';

import Link from 'next/link';
import Image from 'next/image';
import icon from '@/app/icon.svg'
import { usePathname } from 'next/navigation';

const NAV_LINKS = [  
  { label: 'USB Standards', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About / Contact', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-white/10">
      <div className="max-w-8xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between sm:justify-start gap-x-4 sm:gap-x-8 gap-y-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-accent font-bold tracking-[2.5px] sm:tracking-[3px] uppercase text-sm shrink-0 hover:opacity-90 transition-opacity"
        >
          <Image src={icon} alt="" width={32} height={32} aria-hidden="true" />
          <span>USB-C Me</span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={normalizedPath === href ? 'page' : undefined}
              className={`text-fine leading-normal tracking-wide whitespace-nowrap transition-colors ${
                normalizedPath === href
                  ? 'text-accent font-medium'
                  : 'text-dim hover:text-main'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
