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

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-white/10">
      <div className="max-w-8xl mx-auto px-4 h-14 flex items-center gap-8">

        <div className="flex items-center gap-2">
          <Image src={icon} alt="USB-C Me Icon" width={32} height={32} />
          <Link
            href="/"
            className="text-accent font-bold tracking-[3px] uppercase text-sm shrink-0"
          >
            USB-C Me
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`text-fine tracking-wide transition-colors ${
                pathname === href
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
