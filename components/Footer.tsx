import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-8">
      <div className="max-w-8xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
        <p>
          USB-C Me — Reference for USB connectors, data protocols, and power delivery.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/about" className="text-dim hover:text-main transition-colors">
            About &amp; Sources
          </Link>
          <a
            href="https://github.com/ptmakes/usbcme/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dim hover:text-accent transition-colors"
          >
            Spot an error? Open a GitHub issue
          </a>
        </div>
      </div>
    </footer>
  );
}
