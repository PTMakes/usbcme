export default function AboutPage() {
  return (
    <main className="max-w-8xl mx-auto px-4 py-10 space-y-12">
      <h1 className="text-lg font-bold tracking-[3px] text-accent uppercase">About / Contact</h1>

      <section className="space-y-3">
        <h2 className="text-fine font-semibold tracking-[2px] text-muted uppercase">About This Site</h2>
        <p className="text-data text-soft max-w-3xl">
          USB-C Me is a USB specs sheet for USB connectors, USB data protocols, and USB power delivery.
          It also has a shop for future custom high quality and unique USB-C to *XYZ* adapters
        </p>
        <p className="text-data text-soft max-w-3xl">
          All specs are from the USB-IF Organization.
          A zip of USB research resources is available{' '}
          <a href="https://storage.usbcme.com/usb-resources.zip" className="text-accent hover:underline">
            here
          </a>
          .
        </p>
        <p className="text-data text-soft max-w-2xl">
          Images are self created and from{' '}
          <a href="https://en.wikipedia.org/wiki/USB" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
            Wikipedia's USB Page
          </a>
          .
        </p>
        <p className="text-data text-soft max-w-2xl">
          Created by PT from{' '}
          <a href="https://ptmakes.com" className="text-accent hover:underline">
            ptmakes.com
          </a>
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-fine font-semibold tracking-[2px] text-muted uppercase">Contact</h2>
        <div className="grid gap-3 max-w-sm">
          <ContactRow label="Email" value="usbcme@usbcme.com" href="mailto:usbcme@usbcme.com" />
          <ContactRow label="GitHub" value="github.com/ptmakes/usbcme" href="https://github.com/ptmakes/usbcme" />
          <ContactRow label="Corrections" value="Open an issue on GitHub" href="https://github.com/ptmakes/usbcme/issues" />
        </div>
      </section>

    </main>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <div className="flex items-baseline gap-8">
      <span className="text-fine text-muted uppercase tracking-[1px] w-24 shrink-0">{label}</span>
      <a
        href={href}
        className="text-data text-accent hover:underline"
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {value}
      </a>
    </div>
  );
}
