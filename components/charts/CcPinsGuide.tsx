'use client';

import { useState } from 'react';
import DocumentationLink from '@/components/primitives/DocumentationLink';
import { pdEpr, typeCCurrent } from '@/data/specCitations';

interface CcTier {
  readonly id: 'default' | '1.5a' | '3.0a' | 'pd';
  readonly label: string;
  readonly shortLabel: string;
  readonly rp5v: string;
  readonly rp3v3: string;
  readonly currentSource: string;
  readonly ccVoltageRange: string;
  readonly ccNominal: string;
  readonly vbusOutput: string;
  readonly maxPower: string;
  readonly description: string;
}

const CC_TIERS: readonly CcTier[] = [
  {
    id: 'default',
    label: 'Default USB Power',
    shortLabel: 'Default (500–900 mA)',
    rp5v: '56 kΩ ±5%',
    rp3v3: '36 kΩ ±5%',
    currentSource: '80 µA ±20%',
    ccVoltageRange: '0.25 V – 0.61 V',
    ccNominal: '≈ 0.41 V',
    vbusOutput: '5 V @ 500 mA (USB 2.0) / 900 mA (USB 3.x)',
    maxPower: '2.5 W – 4.5 W',
    description:
      'Baseline USB-C attach state. The Source pulls CC up with 56 kΩ (to 5 V) or an 80 µA current source; with the Sink’s 5.1 kΩ Rd pull-down, the CC voltage divider lands near 0.41 V.',
  },
  {
    id: '1.5a',
    label: 'USB Type-C Current @ 1.5 A',
    shortLabel: '1.5 A (7.5 W)',
    rp5v: '22 kΩ ±5%',
    rp3v3: '12 kΩ ±5%',
    currentSource: '180 µA ±8%',
    ccVoltageRange: '0.70 V – 1.16 V',
    ccNominal: '≈ 0.92 V',
    vbusOutput: '5 V @ 1.5 A',
    maxPower: '7.5 W',
    description:
      'Pure resistor/analog advertisement — no digital protocol required. Lowering Rp to 22 kΩ (or 180 µA) raises the CC line voltage to ~0.92 V, telling the Sink it may safely draw up to 1.5 A.',
  },
  {
    id: '3.0a',
    label: 'USB Type-C Current @ 3.0 A',
    shortLabel: '3.0 A (15 W)',
    rp5v: '10 kΩ ±5%',
    rp3v3: '4.7 kΩ ±5%',
    currentSource: '330 µA ±8%',
    ccVoltageRange: '1.31 V – 2.04 V',
    ccNominal: '≈ 1.68 V',
    vbusOutput: '5 V @ 3.0 A',
    maxPower: '15 W',
    description:
      'Highest resistor-only USB-C power level. A 10 kΩ Rp (or 330 µA) pulls the 5.1 kΩ Rd divider up to ~1.68 V, advertising 3 A at 5 V (15 W) without needing a USB PD controller.',
  },
  {
    id: 'pd',
    label: 'USB PD over CC (BMC)',
    shortLabel: 'USB PD (up to 240 W)',
    rp5v: '10 kΩ / 22 kΩ / 56 kΩ + BMC',
    rp3v3: '4.7–36 kΩ + BMC',
    currentSource: 'Rp attach + 300 kbps BMC',
    ccVoltageRange: '0 V – 1.125 V digital pulses',
    ccNominal: 'BMC 300 kbps',
    vbusOutput: '5 V – 48 V @ up to 5 A',
    maxPower: 'Up to 240 W (EPR)',
    description:
      'After Rp/Rd establishes attach and orientation, Source and Sink exchange 300 kbps Biphase Mark Coded (BMC) packets on the active CC wire (Source_Capabilities → Request → Accept → PS_RDY). Cables above 3 A require an e-Marker powered via VCONN.',
  },
];

export default function CcPinsGuide() {
  const [tierId, setTierId] = useState<CcTier['id']>('3.0a');
  const [flipped, setFlipped] = useState(false);
  const [eMarker, setEMarker] = useState(true);

  const tier = CC_TIERS.find((t) => t.id === tierId) ?? CC_TIERS[2];
  const isPd = tier.id === 'pd';

  // Active CC line carries Rp ↔ Rd; opposite line carries VCONN ↔ Ra when an e-Marker cable is present.
  const cc1Active = !flipped;
  const cc2Active = flipped;
  const cc1Y = 122;
  const cc2Y = 186;
  const activeY = cc1Active ? cc1Y : cc2Y;
  const vconnY = cc1Active ? cc2Y : cc1Y;

  return (
    <div className="space-y-4">
      <p className="text-sm text-soft leading-relaxed">
        USB Type-C ports leave <span className="font-semibold text-main">VBUS unpowered (0 V)</span> until a
        connection is detected on the Configuration Channel (<span className="font-semibold text-main">CC1</span> /{' '}
        <span className="font-semibold text-main">CC2</span>). The Source (DFP) places pull-up resistors{' '}
        <span className="font-semibold text-accent">Rp</span> on both CC pins, while the Sink (UFP) places
        independent <span className="font-semibold text-accent">5.1 kΩ Rd</span> pull-down resistors to ground.
        Because a standard USB-C cable wires only one CC line end-to-end, the resistor divider reveals{' '}
        <span className="font-semibold text-main">cable attach</span>,{' '}
        <span className="font-semibold text-main">plug orientation</span>, and the{' '}
        <span className="font-semibold text-main">5 V current limit</span> — and then serves as the wire for{' '}
        <span className="font-semibold text-main">USB PD</span>{' '}
        <DocumentationLink citation={typeCCurrent} ariaLabel="USB Type-C CC resistor specification">
          digital negotiation
        </DocumentationLink>.
      </p>

      {/* Interactive controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="USB-C power tier">
          {CC_TIERS.map((t) => {
            const selected = t.id === tier.id;
            return (
              <button
                key={t.id}
                id={`cc-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="cc-schematic-panel"
                onClick={() => setTierId(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  selected
                    ? 'bg-accent text-bg shadow-sm'
                    : 'bg-hover-bg text-soft hover:text-main border border-white/10'
                }`}
              >
                {t.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-hover-bg border border-white/10 text-soft hover:text-main cursor-pointer"
          >
            Plug: {flipped ? 'Flipped (CC2)' : 'Normal (CC1)'}
          </button>
          <button
            type="button"
            onClick={() => setEMarker((m) => !m)}
            aria-pressed={eMarker}
            className={`px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
              eMarker
                ? 'bg-accent/15 border-accent/40 text-accent'
                : 'bg-hover-bg border-white/10 text-soft hover:text-main'
            }`}
          >
            e-Marker Cable (Ra): {eMarker ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* Live interactive CC pin schematic */}
      <div
        id="cc-schematic-panel"
        role="tabpanel"
        aria-labelledby={`cc-tab-${tier.id}`}
        className="rounded-xl bg-image-bg p-3 sm:p-4 overflow-x-auto"
      >
        <svg
          viewBox="0 0 760 258"
          className="w-full min-w-[640px] max-w-[860px] mx-auto block"
          role="img"
          aria-label={`USB-C CC pin circuit for ${tier.label}`}
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
        >
          {/* Source (DFP) box */}
          <rect x="14" y="16" width="214" height="226" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <text x="121" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#60A5FA">
            SOURCE (HOST / CHARGER)
          </text>
          <text x="121" y="53" textAnchor="middle" fontSize="10" fill="#94A3B8">
            DFP — Pull-up Rp on CC1 &amp; CC2
          </text>

          {/* Cable region */}
          <rect x="252" y="42" width="256" height="196" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="380" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            USB TYPE-C CABLE ({flipped ? 'FLIPPED' : 'NORMAL'})
          </text>

          {/* Sink (UFP) box */}
          <rect x="532" y="16" width="214" height="226" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <text x="639" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#34D399">
            SINK (DEVICE)
          </text>
          <text x="639" y="53" textAnchor="middle" fontSize="10" fill="#94A3B8">
            UFP — Independent 5.1 kΩ Rd
          </text>

          {/* VBUS top rail */}
          <line x1="176" y1="84" x2="584" y2="84" stroke="#DC2626" strokeWidth="3" />
          <rect x="36" y="71" width="140" height="24" rx="5" fill="#7F1D1D" stroke="#DC2626" strokeWidth="1" />
          <text x="106" y="86.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FEE2E2">VBUS Switch (ON)</text>
          <rect x="584" y="71" width="140" height="24" rx="5" fill="#7F1D1D" stroke="#DC2626" strokeWidth="1" />
          <text x="654" y="86.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FEE2E2">VBUS Load</text>
          <rect x="268" y="72" width="224" height="22" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
          <text x="380" y="86.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
            {isPd
              ? eMarker
                ? '5 V – 48 V · up to 5 A (240 W)'
                : '5 V – 20 V · max 3 A (60 W, no e-Marker)'
              : tier.vbusOutput.split(' (')[0]}
          </text>

          {/* Source Rp pull-ups */}
          {[
            { label: 'CC1', y: cc1Y, active: cc1Active },
            { label: 'CC2', y: cc2Y, active: cc2Active },
          ].map((pin) => (
            <g key={pin.label}>
              <rect
                x="36"
                y={pin.y - 14}
                width="126"
                height="28"
                rx="6"
                fill={pin.active ? '#451A03' : eMarker ? '#172554' : '#0F172A'}
                stroke={pin.active ? '#F59E0B' : eMarker ? '#38BDF8' : '#475569'}
                strokeWidth="1.2"
              />
              <text
                x="99"
                y={pin.y - 1}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={pin.active ? '#FCD34D' : eMarker ? '#7DD3FC' : '#94A3B8'}
              >
                {pin.active
                  ? isPd
                    ? 'Rp + PD BMC'
                    : `Rp = ${tier.rp5v.split(' ')[0]} ${tier.rp5v.includes('kΩ') ? 'kΩ' : ''}`
                  : eMarker
                    ? 'VCONN (+5 V)'
                    : 'Rp (Open)'}
              </text>
              <text x="99" y={pin.y + 10} textAnchor="middle" fontSize="8.8" fill="#CBD5E1">
                {pin.active ? tier.currentSource : eMarker ? 'Powers e-Marker IC' : 'Unconnected'}
              </text>
              <line
                x1="162"
                y1={pin.y}
                x2="228"
                y2={pin.y}
                stroke={pin.active ? '#D97706' : eMarker ? '#0284C7' : '#64748B'}
                strokeWidth={pin.active ? '2.5' : '1.6'}
              />
              <text x="210" y={pin.y - 6} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#E2E8F0">
                {pin.label}
              </text>
            </g>
          ))}

          {/* Active CC wire straight across cable */}
          <line x1="228" y1={activeY} x2="532" y2={activeY} stroke="#D97706" strokeWidth="3" />
          <circle cx="228" cy={activeY} r="4" fill="#D97706" />
          <circle cx="532" cy={activeY} r="4" fill="#D97706" />

          {/* Active CC voltage / BMC readout pill */}
          <rect
            x="276"
            y={activeY - 15}
            width="208"
            height="30"
            rx="8"
            fill={isPd ? '#EDE9FE' : '#FEF3C7'}
            stroke={isPd ? '#7C3AED' : '#D97706'}
            strokeWidth="1.4"
          />
          <text
            x="380"
            y={activeY - 1}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={isPd ? '#5B21B6' : '#92400E'}
          >
            {isPd ? 'BMC Digital (300 kbps USB PD)' : `Active CC Voltage: ${tier.ccNominal}`}
          </text>
          <text x="380" y={activeY + 11} textAnchor="middle" fontSize="9" fill="#475569">
            {isPd ? 'Source_Cap → Request → Accept → PS_RDY' : `Valid range: ${tier.ccVoltageRange}`}
          </text>

          {/* Opposite CC line (VCONN + e-Marker Ra inside cable plug) */}
          {eMarker ? (
            <g>
              <line x1="228" y1={vconnY} x2="328" y2={vconnY} stroke="#0284C7" strokeWidth="2.4" />
              <circle cx="228" cy={vconnY} r="3.5" fill="#0284C7" />
              <rect x="328" y={vconnY - 14} width="128" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
              <text x="392" y={vconnY - 1} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#075985">
                e-Marker IC (Ra ≈ 1 kΩ)
              </text>
              <text x="392" y={vconnY + 10} textAnchor="middle" fontSize="8.8" fill="#0369A1">
                Reports 3 A / 5 A / 240 W
              </text>
            </g>
          ) : (
            <g>
              <line x1="228" y1={vconnY} x2="310" y2={vconnY} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="380" y={vconnY + 4} textAnchor="middle" fontSize="9.5" fill="#64748B">
                Unused CC pin (passive cable — no Ra, max 3 A)
              </text>
            </g>
          )}

          {/* Sink Rd pull-downs on both CC1 and CC2 */}
          {[
            { label: 'CC1', y: cc1Y, active: cc1Active },
            { label: 'CC2', y: cc2Y, active: cc2Active },
          ].map((pin) => (
            <g key={`sink-${pin.label}`}>
              <line
                x1="532"
                y1={pin.y}
                x2="594"
                y2={pin.y}
                stroke={pin.active ? '#D97706' : '#64748B'}
                strokeWidth={pin.active ? '2.5' : '1.5'}
                strokeDasharray={pin.active ? undefined : '3 3'}
              />
              <text x="550" y={pin.y - 6} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#E2E8F0">
                {pin.label}
              </text>
              <rect
                x="594"
                y={pin.y - 14}
                width="130"
                height="28"
                rx="6"
                fill={pin.active ? '#064E3B' : '#0F172A'}
                stroke={pin.active ? '#10B981' : '#475569'}
                strokeWidth="1.2"
              />
              <text
                x="659"
                y={pin.y - 1}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={pin.active ? '#6EE7B7' : '#94A3B8'}
              >
                Rd = 5.1 kΩ → GND
              </text>
              <text x="659" y={pin.y + 10} textAnchor="middle" fontSize="8.8" fill="#CBD5E1">
                {pin.active ? `ADC reads ${tier.ccNominal}` : 'Separate 5.1 kΩ'}
              </text>
            </g>
          ))}

          {/* Shared Ground return rail */}
          <line x1="176" y1="226" x2="584" y2="226" stroke="#334155" strokeWidth="2.5" />
          <text x="380" y="221" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
            GND (Common Return)
          </text>
        </svg>

        <p className="mt-2.5 text-xs text-modal-text-secondary leading-relaxed text-center max-w-3xl mx-auto">
          <span className="font-semibold text-modal-text">{tier.label}:</span> {tier.description}
          {isPd && !eMarker && ' With a passive (non-e-Marker) cable, USB PD is capped at 20 V × 3 A (60 W).'}
        </p>
      </div>

      {/* USB-C CC Resistor & Voltage Threshold Table */}
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="border-b border-divider text-xs uppercase tracking-[1px] text-muted">
              <th className="py-2.5 px-3 font-semibold">Power Tier</th>
              <th className="py-2.5 px-3 font-semibold">Source Rp (5 V / 3.3 V)</th>
              <th className="py-2.5 px-3 font-semibold">Current Source</th>
              <th className="py-2.5 px-3 font-semibold">Sink Rd</th>
              <th className="py-2.5 px-3 font-semibold">Sink CC Voltage</th>
              <th className="py-2.5 px-3 font-semibold">Output Limit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider text-sm">
            {CC_TIERS.map((row) => {
              const active = row.id === tier.id;
              return (
                <tr
                  key={row.id}
                  onClick={() => setTierId(row.id)}
                  className={`cursor-pointer transition-colors ${active ? 'bg-accent/10' : 'hover:bg-hover-bg'}`}
                >
                  <td className="py-2 px-3 font-semibold text-main">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTierId(row.id);
                      }}
                      aria-pressed={active}
                      className="text-left font-semibold text-main hover:text-accent cursor-pointer focus-visible:outline-2 focus-visible:outline-accent rounded"
                    >
                      {row.label}
                    </button>
                  </td>
                  <td className="py-2 px-3 text-soft font-mono text-xs">{row.rp5v} / {row.rp3v3}</td>
                  <td className="py-2 px-3 text-subtitle text-xs">{row.currentSource}</td>
                  <td className="py-2 px-3 text-soft font-mono text-xs">5.1 kΩ ±10%</td>
                  <td className="py-2 px-3 text-accent font-mono text-xs">{row.ccVoltageRange}</td>
                  <td className="py-2 px-3 text-soft text-xs">{row.maxPower}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Key practical notes */}
      <div className="grid sm:grid-cols-3 gap-3 text-xs leading-relaxed text-subtitle">
        <div className="rounded-lg bg-hover-bg border border-white/5 p-3">
          <p className="font-semibold text-main mb-1">Why two separate 5.1 kΩ resistors?</p>
          Each CC pin on a Sink must have its own 5.1 kΩ Rd to GND. Tying CC1 and CC2 together to a single resistor breaks
          active e-Marker cables (Ra is seen in parallel with Rd), causing USB-C-to-C chargers to refuse power.
        </div>
        <div className="rounded-lg bg-hover-bg border border-white/5 p-3">
          <p className="font-semibold text-main mb-1">Ra &amp; VCONN (e-Marker cables)</p>
          Electronically marked cables pull the unused CC pin down with <span className="text-main font-mono">Ra (0.8–1.2 kΩ)</span>.
          The Source supplies <span className="text-main">5 V VCONN</span> on that pin to power the cable chip and read its 3 A / 5 A / 240 W rating.
        </div>
        <div className="rounded-lg bg-hover-bg border border-white/5 p-3">
          <p className="font-semibold text-main mb-1">Beyond 15 W requires USB PD</p>
          Resistor sensing tops out at <span className="text-main">5 V × 3 A = 15 W</span>. Any higher voltage (9 V–48 V)
          or current above 3 A (up to 5 A / 240 W) must be negotiated digitally via{' '}
          <DocumentationLink citation={pdEpr} ariaLabel="USB Power Delivery EPR specification">
            USB PD BMC messages
          </DocumentationLink>{' '}
          over the active CC pin.
        </div>
      </div>
    </div>
  );
}
