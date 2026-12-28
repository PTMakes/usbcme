import type { ProtocolDiagram, WireKind } from '@/data/protocolDiagrams';

const STROKE: Record<WireKind, string> = {
  link: '#D97706',
  sideband: '#0D9488',
  control: '#7C3AED',
  data: '#2563EB',
  handshake: '#16A34A',
};

/** Compact miniature Host ↔ Device sequence diagram thumbnail for table rows. */
export default function ProtocolThumb({ diagram }: { diagram: ProtocolDiagram }) {
  const previewSteps = diagram.steps.slice(0, 4);
  return (
    <svg viewBox="0 0 48 44" className="w-full h-full" aria-hidden="true">
      {/* Host & Device headers */}
      <rect x="3" y="3" width="12" height="6" rx="1.5" fill="#1E293B" />
      <rect x="33" y="3" width="12" height="6" rx="1.5" fill="#1E293B" />
      <text x="9" y="7.5" textAnchor="middle" fontSize="4.2" fontWeight="700" fill="#60A5FA">H</text>
      <text x="39" y="7.5" textAnchor="middle" fontSize="4.2" fontWeight="700" fill="#34D399">D</text>

      {/* Vertical lifelines */}
      <line x1="9" y1="9" x2="9" y2="41" stroke="#64748B" strokeWidth="1" strokeDasharray="2 1.5" />
      <line x1="39" y1="9" x2="39" y2="41" stroke="#64748B" strokeWidth="1" strokeDasharray="2 1.5" />

      {/* Preview arrows */}
      {previewSteps.map((step, i) => {
        const y = 15 + i * 7.5;
        const color = STROKE[step.kind];
        return (
          <g key={i}>
            <line x1="11" y1={y} x2="37" y2={y} stroke={color} strokeWidth="1.8" />
            {(step.dir === 'host-to-device' || step.dir === 'bidirectional') && (
              <polygon points={`37,${y} 33.5,${y - 2.3} 33.5,${y + 2.3}`} fill={color} />
            )}
            {(step.dir === 'device-to-host' || step.dir === 'bidirectional') && (
              <polygon points={`11,${y} 14.5,${y - 2.3} 14.5,${y + 2.3}`} fill={color} />
            )}
          </g>
        );
      })}
    </svg>
  );
}
