import { Cable, Zap, Tv, Gauge } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function IntroRow({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={16} className="text-accent shrink-0 mt-0.5" />
      <p className="text-sm text-white/70 leading-relaxed">
        <span className="font-bold text-white">{title}&nbsp;&nbsp;</span>
        {body}
      </p>
    </div>
  );
}

export default function IntroSection() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-white/70 leading-relaxed">
        USB standards separate{' '}
        <span className="font-semibold text-accent">data transfer</span>
        {' '}and{' '}
        <span className="font-semibold text-accent">power delivery</span>
        {' '}into two independent systems. The physical connector determines what is possible in
        hardware, but the actual capabilities depend on which protocols both connected devices
        mutually support — negotiated automatically at connection time.
      </p>

      <IntroRow
        icon={Cable}
        title="Connectors"
        body="The physical plug and socket (Type-A, Type-C, Micro-B, etc.). A connector type sets the maximum possible speed and power, but does not guarantee any particular protocol support."
      />
      <IntroRow
        icon={Gauge}
        title="Data protocols"
        body="USB 1.0 through USB4 Gen 4 define transfer speed in Gbps. Speed depends on the cable, the host, and the device all supporting the same generation. A USB4 port with a USB 2.0 cable runs at USB 2.0 speed."
      />
      <IntroRow
        icon={Zap}
        title="Power protocols"
        body="Charging speed is negotiated separately from data. USB PD (Power Delivery) is the open standard; Quick Charge, Apple Fast Charge, and others are proprietary alternatives. A charger and device must share a protocol to charge faster than the 5 W USB default."
      />
      <IntroRow
        icon={Tv}
        title="Alternative modes"
        body="USB-C can carry non-USB signals over the same cable — DisplayPort, HDMI, Thunderbolt, and more. These are negotiated at connection time and require support from both the cable and the connected devices."
      />

      <p className="text-sm text-white/38 leading-relaxed">
        The charts below show each category sorted chronologically so you can follow how capabilities evolved over time.
      </p>
    </div>
  );
}
