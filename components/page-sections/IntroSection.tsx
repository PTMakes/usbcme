import { Cable, Zap, Tv, Gauge } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function IntroRow({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={16} className="text-accent shrink-0 mt-0.5" />
      <p className="text-sm text-soft leading-relaxed">
        <span className="font-bold text-main">{title}&nbsp;&nbsp;</span>
        {body}
      </p>
    </div>
  );
}

export default function IntroSection() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-soft leading-relaxed">
        USB standards separate{' '}
        <span className="font-semibold text-accent">data transfer</span>
        {' '}and{' '}
        <span className="font-semibold text-accent">power delivery</span>
        {' '}into two independent systems. The physical connector determines what is possible in
        hardware, but the actual capabilities depend on which protocols both connected devices support.
      </p>

      <IntroRow
        icon={Cable}
        title="Connectors"
        body="The physical plug and receptacle (Type-A, Type-C, Micro-B, etc.). A connector sets the hardware limit on the maximum possible speed and power, but does not guarantee any particular protocol support."
      />
      <IntroRow
        icon={Gauge}
        title="Data protocols"
        body="The protocol that determines the supported transfer speeds and supported methods. Speed depends on the cable, the host, and the device all supporting the same generation. A USB4 receptacle with a USB 2.0 cable runs at USB 2.0 speed."
      />
      <IntroRow
        icon={Zap}
        title="Power protocols"
        body="The protocol that determines the supported charging speed of Voltage (V) and Amperage (A). A charger and device must share a protocol to charge faster than the USB default of 5 V × 500 mA (2.5 W for USB 2.0) or 5 V × 900 mA (4.5 W for USB 3.x)."
      />
      <IntroRow
        icon={Tv}
        title="Alternative modes"
        body="USB-C can carry non-USB signals over the same cable — DisplayPort, HDMI, Thunderbolt, and more. These are negotiated at connection time and require support from both the cable and the connected devices."
      />
    </div>
  );
}
