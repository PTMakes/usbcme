import type { AlternativeMode, DataProtocol } from './types';

export type WireDirection = 'host-to-device' | 'device-to-host' | 'bidirectional';

export type WireKind = 'link' | 'control' | 'data' | 'handshake' | 'sideband';

export interface WireStep {
  readonly phase: string;
  readonly dir: WireDirection;
  readonly command: string;
  readonly detail: string;
  readonly kind: WireKind;
}

export interface ProtocolDiagram {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly hostLabel?: string;
  readonly deviceLabel?: string;
  readonly signaling: string;
  readonly framing: string;
  readonly flowControl: string;
  readonly summary: string;
  readonly steps: readonly WireStep[];
}

export const protocolDiagrams: Readonly<Record<string, ProtocolDiagram>> = {
  'usb1-low-speed': {
    id: 'usb1-low-speed',
    title: 'USB 1.x Low-Speed (1.5 Mbps)',
    subtitle: 'Host-polled half-duplex Token → Data → Handshake over D+/D−',
    signaling: 'NRZI differential on D+/D−; 1.5 kΩ pull-up on D− signals Low-Speed attach',
    framing: 'No SOF packets — Host sends Low-Speed EOP Keep-Alive every 1.0 ms',
    flowControl: 'Host-driven polling with ACK / NAK / STALL handshakes (8 B max packet)',
    summary:
      'Every transaction is initiated by the Host. Control transfers enumerate the device using SETUP/DATA0/ACK, followed by Interrupt IN polling for HID keyboards and mice.',
    steps: [
      { phase: 'Attach & Reset', dir: 'device-to-host', command: 'Pull D− High (1.5 kΩ)', detail: 'Signals Low-Speed (1.5 Mbps) device attached', kind: 'link' },
      { phase: 'Attach & Reset', dir: 'host-to-device', command: 'SE0 Bus Reset (≥ 10 ms)', detail: 'Both D+ and D− driven low; device enters Default address 0', kind: 'link' },
      { phase: 'Enumeration (Control)', dir: 'host-to-device', command: 'SETUP → DATA0 (GET_DESCRIPTOR)', detail: '8-byte setup packet requesting Device Descriptor', kind: 'control' },
      { phase: 'Enumeration (Control)', dir: 'device-to-host', command: 'ACK', detail: 'Confirms SETUP stage received cleanly', kind: 'handshake' },
      { phase: 'Enumeration (Control)', dir: 'host-to-device', command: 'IN Token', detail: 'Host polls Endpoint 0 for descriptor payload', kind: 'control' },
      { phase: 'Enumeration (Control)', dir: 'device-to-host', command: 'DATA1 (≤ 8 B payload)', detail: 'Device returns descriptor bytes; Host replies ACK', kind: 'data' },
      { phase: 'Enumeration (Control)', dir: 'host-to-device', command: 'SET_ADDRESS → SET_CONFIGURATION', detail: 'Assigns unique 7-bit address (1–127) and activates config', kind: 'control' },
      { phase: 'Interrupt Transfer', dir: 'host-to-device', command: 'IN Token (periodic poll)', detail: 'Host polls HID endpoint on interval; EOP Keep-Alive every 1 ms', kind: 'control' },
      { phase: 'Interrupt Transfer', dir: 'device-to-host', command: 'DATA0/1 (≤ 8 B) or NAK', detail: 'Returns HID report (Host sends ACK) or NAK if no new input', kind: 'data' },
    ],
  },

  'usb1-full-speed': {
    id: 'usb1-full-speed',
    title: 'USB 1.x / 2.0 Full-Speed (12 Mbps)',
    subtitle: 'Host-polled 1 ms SOF frames with Control, Bulk, Interrupt & Isochronous',
    signaling: 'NRZI differential on D+/D−; 1.5 kΩ pull-up on D+ signals Full-Speed attach',
    framing: 'Host broadcasts SOF (Start of Frame) every 1.0 ms with 11-bit frame number',
    flowControl: '3-phase Token → Data → Handshake (ACK / NAK / STALL); up to 64 B Bulk/Control',
    summary:
      'Adds 1 ms Start-of-Frame timing, Bulk transfers for reliable block data, and Isochronous transfers (no handshake) for real-time audio streams.',
    steps: [
      { phase: 'Attach & Frame Sync', dir: 'device-to-host', command: 'Pull D+ High (1.5 kΩ)', detail: 'Signals Full-Speed (12 Mbps) attach; Host issues SE0 Reset', kind: 'link' },
      { phase: 'Attach & Frame Sync', dir: 'host-to-device', command: 'SOF (Frame #N, every 1 ms)', detail: 'Broadcast Start-of-Frame synchronizes bus timing', kind: 'link' },
      { phase: 'Enumeration (Control)', dir: 'host-to-device', command: 'SETUP → DATA0 (GET_DESCRIPTOR)', detail: 'Host reads Device, Config & String descriptors (up to 64 B)', kind: 'control' },
      { phase: 'Enumeration (Control)', dir: 'device-to-host', command: 'ACK → DATA1 (Descriptor)', detail: 'Device returns descriptor; Host confirms ACK & sends SET_ADDRESS', kind: 'handshake' },
      { phase: 'Bulk OUT Transfer', dir: 'host-to-device', command: 'OUT Token → DATA0/1 (≤ 64 B)', detail: 'Host sends address/endpoint token followed immediately by payload', kind: 'data' },
      { phase: 'Bulk OUT Transfer', dir: 'device-to-host', command: 'ACK / NAK / STALL', detail: 'ACK accepts & flips DATA0↔1; NAK requests retry; STALL halts', kind: 'handshake' },
      { phase: 'Bulk IN Transfer', dir: 'host-to-device', command: 'IN Token', detail: 'Host grants bus turnaround to Device endpoint', kind: 'control' },
      { phase: 'Bulk IN Transfer', dir: 'device-to-host', command: 'DATA0/1 (≤ 64 B)', detail: 'Device transmits packet; Host responds ACK (or omits on Isoch)', kind: 'data' },
    ],
  },

  'usb2-high-speed': {
    id: 'usb2-high-speed',
    title: 'USB 2.0 High-Speed (480 Mbps)',
    subtitle: 'Chirp K-J speed negotiation, 125 µs microframes & PING/NYET flow control',
    signaling: 'Current-mode differential on D+/D− (±400 mV across 45 Ω); NRZI + bit stuffing',
    framing: '8 microframes per 1 ms frame — Host sends SOF every 125 µs',
    flowControl: '512 B Bulk packets; NYET + PING avoids resending full 512 B payloads when busy',
    summary:
      'Starts as Full-Speed (D+ pull-up), then uses a Chirp K / K-J handshake during reset to switch to 480 Mbps. Adds NYET and PING tokens so the Host checks buffer readiness before sending 512-byte OUT payloads.',
    steps: [
      { phase: 'High-Speed Chirp', dir: 'device-to-host', command: 'Pull D+ High → Chirp K', detail: 'During Host SE0 Reset, Device drives Chirp K to advertise HS', kind: 'link' },
      { phase: 'High-Speed Chirp', dir: 'host-to-device', command: 'Chirp K-J-K-J-K-J', detail: 'Host confirms HS; Device drops 1.5 kΩ pull-up → 45 Ω HS termination', kind: 'link' },
      { phase: 'Microframe & Control', dir: 'host-to-device', command: 'SOF (every 125 µs) → SETUP', detail: '125 µs microframe timing; GET_DESCRIPTOR / SET_ADDRESS / SET_CONFIG', kind: 'control' },
      { phase: 'Bulk OUT + NYET', dir: 'host-to-device', command: 'OUT Token → DATA0 (512 B)', detail: 'Host streams 512-byte High-Speed Bulk payload', kind: 'data' },
      { phase: 'Bulk OUT + NYET', dir: 'device-to-host', command: 'NYET (Accepted, Buffer Full)', detail: 'Packet accepted, but Device cannot take another 512 B packet yet', kind: 'handshake' },
      { phase: 'PING Flow Control', dir: 'host-to-device', command: 'PING Token', detail: 'Tiny probe asks if Device buffer is free (no 512 B payload wasted)', kind: 'control' },
      { phase: 'PING Flow Control', dir: 'device-to-host', command: 'NAK (busy) ... then ACK (ready)', detail: 'Once Device replies ACK, Host sends next OUT + DATA1 (512 B)', kind: 'handshake' },
      { phase: 'Bulk IN Transfer', dir: 'host-to-device', command: 'IN Token', detail: 'Host requests IN data; Device sends DATA0/1 (512 B) → Host ACK', kind: 'data' },
    ],
  },

  'usb3-gen1x1': {
    id: 'usb3-gen1x1',
    title: 'USB 3.2 Gen 1x1 / USB 3.0 (5 Gbps)',
    subtitle: 'Dual-simplex routed packets, LFPS training & async NRDY/ERDY flow control',
    signaling: 'Separate SSTX± and SSRX± pairs (full-duplex); 8b/10b line coding at 5 GT/s',
    framing: 'Unicast routed packets (LMP, TP, DP = DPH+DPP, ITP) — no broadcast polling',
    flowControl: 'Credit-based ACK TP (NumP bursts up to 16 × 1024 B) + async NRDY / ERDY',
    summary:
      'Eliminates USB 2.0 broadcast polling. Separate TX and RX pairs allow simultaneous bidirectional transfers, and devices asynchronously signal readiness with ERDY instead of being polled.',
    steps: [
      { phase: 'Link Training (LTSSM)', dir: 'bidirectional', command: 'Rx.Detect → LFPS Polling', detail: 'Low-Frequency Periodic Signaling wakes receivers across SSTX/SSRX', kind: 'link' },
      { phase: 'Link Training (LTSSM)', dir: 'bidirectional', command: 'TSEQ → TS1 → TS2 (8b/10b)', detail: 'Bit lock, symbol lock, scrambling & link configuration → U0 Active', kind: 'link' },
      { phase: 'Link Management', dir: 'bidirectional', command: 'LMP (Port Cap / Port Config)', detail: 'Exchanges link capabilities & sets packet routing tier', kind: 'control' },
      { phase: 'Bulk OUT Burst', dir: 'host-to-device', command: 'DP (DPH Header + DPP ≤ 1024 B)', detail: 'Host bursts up to 16 data packets simultaneously without waiting', kind: 'data' },
      { phase: 'Bulk OUT Burst', dir: 'device-to-host', command: 'ACK TP (SeqNum, NumP credits)', detail: 'Acknowledges sequence number & grants remaining buffer credits', kind: 'handshake' },
      { phase: 'Async IN (No Polling)', dir: 'host-to-device', command: 'ACK TP (IN request, NumP)', detail: 'Host asks Device endpoint to transmit buffered data', kind: 'control' },
      { phase: 'Async IN (No Polling)', dir: 'device-to-host', command: 'NRDY TP → (later) ERDY TP', detail: 'Device reports Not Ready, sleeps link, then sends ERDY when ready', kind: 'handshake' },
      { phase: 'Async IN (No Polling)', dir: 'device-to-host', command: 'DP Burst (DPH + DPP 1024 B)', detail: 'Host sends ACK TP → Device bursts data; LGO_U1/LAU sleeps idle link', kind: 'data' },
    ],
  },

  'usb3-gen2x1': {
    id: 'usb3-gen2x1',
    title: 'USB 3.2 Gen 2x1 / USB 3.1 (10 Gbps)',
    subtitle: 'SuperSpeedPlus 128b/132b encoding with SCD / LBPM Gen 2 negotiation',
    signaling: 'Dual-simplex SSTX± & SSRX± at 10 GT/s; 128b/132b encoding (~3% overhead vs 20%)',
    framing: 'Routed SuperSpeedPlus packets (DPH + DPP up to 1024 B, TP, LMP, ITP)',
    flowControl: 'Credit-based ACK TP bursts, async NRDY/ERDY & Precision Time Measurement (PTM)',
    summary:
      'Doubles effective throughput by running at 10 GT/s and replacing 8b/10b with 128b/132b block coding. Adds SCD1/SCD2 and LBPM PWM messaging during LFPS to negotiate Gen 2 and transmitter equalization.',
    steps: [
      { phase: 'SSP Negotiation', dir: 'bidirectional', command: 'LFPS → SCD1 / SCD2', detail: 'PWM-encoded LFPS announces SuperSpeedPlus (10 Gbps) capability', kind: 'link' },
      { phase: 'SSP Negotiation', dir: 'bidirectional', command: 'LBPM (PHY Capability / Ready)', detail: 'Negotiates Gen 2 speed (10 GT/s) before high-speed symbol lock', kind: 'link' },
      { phase: '128b/132b Training', dir: 'bidirectional', command: 'TS1 (Tx EQ) → TS2 → U0 Active', detail: 'Channel equalization & 128b/132b block sync lock on SSTX/SSRX', kind: 'link' },
      { phase: 'Link & Timing', dir: 'host-to-device', command: 'LMP + ITP (Timestamp Packet)', detail: 'Configures link parameters & distributes bus interval timestamps', kind: 'control' },
      { phase: 'Full-Duplex Data', dir: 'host-to-device', command: 'DP (DPH + DPP 1024 B bursts)', detail: 'Host streams routed OUT bursts while concurrently receiving IN', kind: 'data' },
      { phase: 'Full-Duplex Data', dir: 'device-to-host', command: 'ACK TP (NumP) / NRDY → ERDY', detail: 'Windowed credit acknowledgement & event-driven IN readiness', kind: 'handshake' },
      { phase: 'Power Management', dir: 'bidirectional', command: 'LGO_U1/U2 ↔ LAU / LXU', detail: 'Rapidly transitions idle link into low-power U1/U2 states', kind: 'control' },
    ],
  },

  'usb3-dual-lane': {
    id: 'usb3-dual-lane',
    title: 'USB 3.2 Dual-Lane (Gen 1x2 10G / Gen 2x2 20G)',
    subtitle: 'Bonded 2×TX + 2×RX SuperSpeed lanes over USB Type-C',
    signaling: 'All 4 USB-C SuperSpeed pairs (TX1/TX2 + RX1/RX2); 128b/132b per lane',
    framing: 'Multi-lane striped DPH/DPP packets across Lane 0 and Lane 1',
    flowControl: 'Shared link-layer ACK TP credits + NRDY/ERDY across bonded dual lanes',
    summary:
      'Bonds both USB-C SuperSpeed lane pairs (2 × 5 Gbps for Gen 1x2, or 2 × 10 Gbps for Gen 2x2) negotiated via LBPM, striping bytes across Lane 0 and Lane 1 with automatic lane deskew.',
    steps: [
      { phase: 'Dual-Lane Discovery', dir: 'bidirectional', command: 'LFPS → SCD1 / SCD2', detail: 'Declares SuperSpeedPlus & multi-lane (x2) USB-C capability', kind: 'link' },
      { phase: 'Dual-Lane Discovery', dir: 'bidirectional', command: 'LBPM (Gen 1x2 / Gen 2x2)', detail: 'Confirms 2 active TX lanes + 2 active RX lanes on Type-C cable', kind: 'link' },
      { phase: 'Per-Lane Training', dir: 'bidirectional', command: 'TS1 / TS2 on Lane 0 + Lane 1', detail: 'Independent Tx EQ and inter-lane deskew → bonded U0 Active', kind: 'link' },
      { phase: 'Bonded Data Plane', dir: 'host-to-device', command: 'Striped DP (Lane 0 + Lane 1)', detail: 'DPH + DPP payloads striped across both lanes (up to 20 Gbps)', kind: 'data' },
      { phase: 'Bonded Data Plane', dir: 'device-to-host', command: 'ACK TP (NumP) + Striped IN DP', detail: 'Simultaneous dual-lane IN bursts + credit-based ACK / ERDY', kind: 'handshake' },
      { phase: 'Link Power Mgmt', dir: 'bidirectional', command: 'LMP / LGO_U1 ↔ LAU', detail: 'Coordinates both lane pairs entering/exiting low-power U1/U2', kind: 'control' },
    ],
  },

  'usb4-gen2-gen3': {
    id: 'usb4-gen2-gen3',
    title: 'USB4 Gen 2 / Gen 3 (10 / 20 / 40 Gbps)',
    subtitle: 'Connection Manager fabric tunneling USB3, DisplayPort & PCIe over USB-C',
    signaling: 'NRZ (64b/66b Gen 2 or 128b/132b Gen 3) on 1 or 2 bonded USB-C pairs + SBU Sideband',
    framing: 'Fixed 32-bit transport header + tunneled protocol payloads routed by HopID',
    flowControl: 'Per-HopID buffer credit flow control across Host Router & Device Router',
    hostLabel: 'Host (Conn. Manager)',
    deviceLabel: 'Device Router',
    summary:
      'Replaces point-to-point USB signaling with a packet-switched Router fabric. USB-C PD enters USB4 mode, Sideband (SBU) brings up bonded lanes, and the Host Connection Manager sets up independent tunnels for USB 3.x, DisplayPort, and PCIe.',
    steps: [
      { phase: 'USB-C PD Handoff', dir: 'host-to-device', command: 'PD Enter_USB (USB4 Mode)', detail: 'Negotiated over CC pin (checks e-Marker cable speed rating)', kind: 'sideband' },
      { phase: 'Sideband Bring-Up', dir: 'bidirectional', command: 'SB Channel (SBU1/SBU2) Init', detail: '1 Mbps UART-style sideband exchanges router & lane parameters', kind: 'sideband' },
      { phase: 'Lane Bonding', dir: 'bidirectional', command: 'TS1 / TS2 → Lane Bonding → CL0', detail: 'Trains Lane 0 (+ Lane 1 for x2) into unified 20/40 Gbps link', kind: 'link' },
      { phase: 'Control Plane', dir: 'host-to-device', command: 'Control Packet (Read Config)', detail: 'Connection Manager enumerates Router & Protocol Adapters', kind: 'control' },
      { phase: 'Control Plane', dir: 'host-to-device', command: 'Write Config (HopIDs & Credits)', detail: 'Allocates HopID paths & buffer credits for each tunnel', kind: 'control' },
      { phase: 'Tunneled Traffic', dir: 'bidirectional', command: 'USB3 + DisplayPort + PCIe Tunnels', detail: 'Multiplexed packets share full link bandwidth dynamically', kind: 'data' },
      { phase: 'Flow Control', dir: 'device-to-host', command: 'Notification / Credit Return', detail: 'Returns HopID buffer credits & handles hot-plug events', kind: 'handshake' },
    ],
  },

  'usb4-gen4': {
    id: 'usb4-gen4',
    title: 'USB4 Gen 4x2 (80 Gbps / 120 ⇄ 40 Gbps)',
    subtitle: 'PAM3 signaling with dynamic Asymmetric Mode (3 TX + 1 RX lanes)',
    signaling: 'PAM3 (3-level, 11 bits per 7 trits) at 25.6 GBaud = 40 Gbps/lane + RS-FEC',
    framing: 'USB4 v2 Router fabric with HopID tunneling (USB3 20G, DP 2.1, PCIe 4.0)',
    flowControl: 'Dynamic symmetric (80/80) or asymmetric (120/40) lane switching + HopID credits',
    hostLabel: 'Host (Conn. Manager)',
    deviceLabel: 'Device Router',
    summary:
      'Upgrades the USB4 physical layer to PAM3 with Reed-Solomon FEC for 40 Gbps per lane (80 Gbps symmetric). When driving high-bandwidth 8K/high-Hz displays, the Connection Manager can reconfigure the 4 lanes to 3 TX (120 Gbps) + 1 RX (40 Gbps).',
    steps: [
      { phase: 'PD & Sideband', dir: 'host-to-device', command: 'PD Enter_USB (USB4 Gen 4)', detail: 'Verifies passive/active 80 Gbps cable via e-Marker over CC', kind: 'sideband' },
      { phase: 'PD & Sideband', dir: 'bidirectional', command: 'SB Channel (PAM3 + Asym Cap)', detail: 'Negotiates Gen 4 PAM3 signaling & optional 3TX/1RX asymmetric mode', kind: 'sideband' },
      { phase: 'PAM3 Training', dir: 'bidirectional', command: 'PAM3 EQ + RS-FEC Lock → CL0', detail: '25.6 GBaud PAM3 training across bonded lanes (80 Gbps bidirectional)', kind: 'link' },
      { phase: 'Router Config', dir: 'host-to-device', command: 'Control Packet (Path & Asym Config)', detail: 'Allocates USB 3.2 (20 Gbps), DP 2.1, and PCIe Gen 4 tunnels', kind: 'control' },
      { phase: 'Asymmetric Boost', dir: 'host-to-device', command: '3× TX Lanes (120 Gbps) → Display', detail: 'Optional 3-lane TX burst for uncompressed 8K / multi-4K displays', kind: 'data' },
      { phase: 'Return & Credits', dir: 'device-to-host', command: '1× RX Lane (40 Gbps) + Credits', detail: 'Simultaneous 40 Gbps upstream PCIe/USB data & credit return', kind: 'handshake' },
    ],
  },

  'thunderbolt-1-2': {
    id: 'thunderbolt-1-2',
    title: 'Thunderbolt 1 / 2 (10 / 20 Gbps)',
    subtitle: 'PCIe + DisplayPort multiplexed over Mini-DisplayPort',
    signaling: 'Dual 10 Gbps full-duplex lanes on Mini-DP (independent in TB1, bonded 20 Gbps in TB2)',
    framing: 'Thunderbolt packet-switched transport encapsulating PCIe 2.0 ×4 + DisplayPort',
    flowControl: 'Controller-managed virtual channels with credit-based flow control',
    hostLabel: 'Host TB Controller',
    deviceLabel: 'Device TB Controller',
    summary:
      'Tunnels native PCIe and DisplayPort streams over a single Mini-DisplayPort cable using a Thunderbolt fabric controller at each end (daisy-chaining up to 6 devices).',
    steps: [
      { phase: 'Link Bring-Up', dir: 'bidirectional', command: 'Cable Detect & 10G Lane Training', detail: 'Trains 2×10 Gbps channels (TB2 bonds into one 20 Gbps pipe)', kind: 'link' },
      { phase: 'Fabric Enum', dir: 'host-to-device', command: 'Control Packets (Route Config)', detail: 'Host TB Controller maps daisy-chain topology & path credits', kind: 'control' },
      { phase: 'Tunneled PCIe', dir: 'bidirectional', command: 'PCIe 2.0 ×4 TLPs (Read/Write)', detail: 'Direct DMA / storage / networking packets tunnel over fabric', kind: 'data' },
      { phase: 'Tunneled Video', dir: 'host-to-device', command: 'DisplayPort Main Link + AUX', detail: 'Native DP 1.1a (TB1) or DP 1.2 4K (TB2) stream multiplexed', kind: 'data' },
      { phase: 'Flow Control', dir: 'device-to-host', command: 'Link Credit Return / Hot-Plug', detail: 'Maintains per-channel credits & handles daisy-chain hot-plug', kind: 'handshake' },
    ],
  },

  'thunderbolt-3-4': {
    id: 'thunderbolt-3-4',
    title: 'Thunderbolt 3 / 4 (40 Gbps)',
    subtitle: 'USB-C PD Enter Mode → PCIe 3.0 ×4 + DisplayPort + USB3 tunneling',
    signaling: '2× 20 Gbps NRZ bonded lanes on USB-C (SBU sideband + CC PD control)',
    framing: '40 Gbps packet-switched fabric (TB4 mandates full USB4 Gen 3x2 compliance)',
    flowControl: 'Connection Manager HopID routing, per-tunnel credits & VT-d DMA protection (TB4)',
    hostLabel: 'Host (TB / USB4 CM)',
    deviceLabel: 'TB3 / TB4 Device',
    summary:
      'Enters Thunderbolt mode over USB-C PD (or USB4 Enter_USB on TB4), then tunnels PCIe 3.0 ×4 (32 Gbps data), dual 4K DisplayPort streams, and USB 3.x over 40 Gbps bonded lanes.',
    steps: [
      { phase: 'USB-C PD Discovery', dir: 'host-to-device', command: 'PD Discover Identity / SVID (0x8087)', detail: 'Identifies Thunderbolt capability & checks active/passive 40G cable', kind: 'sideband' },
      { phase: 'USB-C PD Discovery', dir: 'host-to-device', command: 'PD Enter Mode / Enter_USB', detail: 'Switches USB-C SuperSpeed & SBU pins into Thunderbolt/USB4 mode', kind: 'sideband' },
      { phase: 'Link Training', dir: 'bidirectional', command: 'SB Channel → 2×20 Gbps Bond → CL0', detail: 'Sideband setup + 40 Gbps lane bonding on TX1/TX2 & RX1/RX2', kind: 'link' },
      { phase: 'Control Plane', dir: 'host-to-device', command: 'Config Space + IOMMU/DMA Setup', detail: 'Configures router HopIDs; TB4 enforces Intel VT-d DMA protection', kind: 'control' },
      { phase: 'Tunneled Streams', dir: 'bidirectional', command: 'PCIe 3.0 ×4 + DP 1.2/1.4 + USB3', detail: 'Concurrent 32 Gbps PCIe, dual 4K displays, and USB data tunnels', kind: 'data' },
      { phase: 'Credits & Wake', dir: 'device-to-host', command: 'Credit Return / Wake Event', detail: 'Per-tunnel credit return & wake-from-sleep signaling (TB4)', kind: 'handshake' },
    ],
  },

  'thunderbolt-5': {
    id: 'thunderbolt-5',
    title: 'Thunderbolt 5 (80 Gbps / 120 ⇄ 40 Gbps)',
    subtitle: 'PAM3 signaling with Bandwidth Boost & 64 Gbps PCIe 4.0 tunneling',
    signaling: 'PAM3 at 25.6 GBaud per lane (USB4 v2 PHY) + RS-FEC on USB Type-C',
    framing: '80 Gbps symmetric or 120 Gbps TX / 40 Gbps RX Bandwidth Boost',
    flowControl: 'USB4 v2 Connection Manager dynamic asymmetric lane allocation + HopID credits',
    hostLabel: 'Host (TB5 / USB4 v2)',
    deviceLabel: 'TB5 Device / Dock',
    summary:
      'Built on USB4 v2 PAM3 signaling, doubling baseline bandwidth to 80 Gbps bidirectional (64 Gbps PCIe 4.0) and automatically engaging 120 Gbps Bandwidth Boost for multi-4K/8K high-refresh displays.',
    steps: [
      { phase: 'PD & Sideband', dir: 'host-to-device', command: 'PD Enter_USB (USB4 v2 / TB5)', detail: 'Verifies 80/120G cable via e-Marker over CC pin', kind: 'sideband' },
      { phase: 'PAM3 Training', dir: 'bidirectional', command: 'SB Channel → PAM3 EQ → CL0', detail: 'Establishes 80 Gbps bidirectional (2×40 Gbps) PAM3 link', kind: 'link' },
      { phase: 'Bandwidth Boost', dir: 'host-to-device', command: 'Reconfigure → 3×TX (120G) / 1×RX (40G)', detail: 'Triggered automatically when display demand exceeds 80 Gbps', kind: 'control' },
      { phase: 'Tunneled Traffic', dir: 'host-to-device', command: 'DP 2.1 + PCIe 4.0 (64 Gbps) + USB3', detail: 'Tunnels multi-4K@144Hz / 8K video alongside PCIe Gen 4 storage/eGPU', kind: 'data' },
      { phase: 'Upstream & Credits', dir: 'device-to-host', command: '40 Gbps Return + HopID Credits', detail: 'Full upstream PCIe/USB return path & flow-control credit updates', kind: 'handshake' },
    ],
  },

  'dp-alt-mode': {
    id: 'dp-alt-mode',
    title: 'DisplayPort Alt Mode over USB-C',
    subtitle: 'USB PD SVID 0xFF01 negotiation → AUX CH link training → Main Link video',
    signaling: 'HBR2 / HBR3 / UHBR10–20 on 2 or 4 USB-C SuperSpeed lanes; AUX CH on SBU1/SBU2',
    framing: 'Pin Assignment C (4 DP lanes) or Pin Assignment D (2 DP lanes + USB 3.x)',
    flowControl: '1 Mbps Manchester AUX CH DPCD register reads/writes + HPD interrupt events',
    hostLabel: 'Source (USB-C Host)',
    deviceLabel: 'Sink (DP Display)',
    summary:
      'USB PD structured VDMs discover VESA SVID 0xFF01 and configure USB-C pin mapping. Once entered, SBU1/SBU2 become the DisplayPort AUX channel for DPCD link training before video streams across 2 or 4 SuperSpeed lanes.',
    steps: [
      { phase: 'PD VDM Discovery', dir: 'host-to-device', command: 'Discover Identity → Discover SVIDs', detail: 'Structured VDM over CC pin; Display advertises VESA SVID 0xFF01', kind: 'sideband' },
      { phase: 'PD VDM Discovery', dir: 'host-to-device', command: 'Discover Modes → Enter Mode', detail: 'Selects DisplayPort Alt Mode & enters VESA mode', kind: 'sideband' },
      { phase: 'Pin Assignment', dir: 'host-to-device', command: 'DP Configure (Pin Assign C or D)', detail: 'C = 4 DP lanes (full speed); D = 2 DP lanes + simultaneous USB 3.x', kind: 'control' },
      { phase: 'AUX Link Training', dir: 'device-to-host', command: 'DP Status Update (HPD = High)', detail: 'Display signals Hot Plug Detect over PD VDM', kind: 'handshake' },
      { phase: 'AUX Link Training', dir: 'bidirectional', command: 'AUX CH (SBU1/2): Read EDID & DPCD', detail: 'Source reads display modes & runs Clock Recovery + Channel EQ', kind: 'link' },
      { phase: 'Video Stream', dir: 'host-to-device', command: 'Main Link (HBR2 / HBR3 / UHBR)', detail: 'Uncompressed or DSC-compressed video + audio frames on 2 or 4 lanes', kind: 'data' },
    ],
  },

  'hdmi-alt-mode': {
    id: 'hdmi-alt-mode',
    title: 'HDMI Alt Mode (HDMI 1.4b over USB-C)',
    subtitle: 'USB PD HDMI SVID negotiation → native TMDS signaling over SuperSpeed pairs',
    signaling: '3× TMDS data pairs + 1× TMDS clock pair on USB-C SuperSpeed pins (up to 10.2 Gbps)',
    framing: 'Native HDMI 1.4b video/audio/InfoFrames without protocol conversion',
    flowControl: 'DDC (I2C EDID), CEC, and HPD mapped onto SBU1/SBU2 and CC pins',
    hostLabel: 'Source (USB-C Host)',
    deviceLabel: 'HDMI Sink (TV/Monitor)',
    summary:
      'Negotiated via USB PD VDMs, remapping the four USB-C SuperSpeed pairs to native HDMI 1.4b TMDS clock + RGB channels while SBU/CC handle DDC, CEC, and HPD.',
    steps: [
      { phase: 'PD VDM Negotiation', dir: 'host-to-device', command: 'Discover SVIDs → Enter Mode (HDMI)', detail: 'Structured VDM over CC pin selects HDMI Alt Mode (SVID 0xFF02)', kind: 'sideband' },
      { phase: 'EDID & HDCP', dir: 'bidirectional', command: 'DDC / I2C (over SBU) + HPD', detail: 'Reads sink EDID capabilities & negotiates HDCP encryption', kind: 'control' },
      { phase: 'TMDS Stream', dir: 'host-to-device', command: 'TMDS Clock + 3× Data Channels', detail: 'Streams native HDMI 1.4b video/audio (up to 4K@30Hz, 10.2 Gbps)', kind: 'data' },
      { phase: 'Consumer Control', dir: 'bidirectional', command: 'HDMI CEC Messages', detail: 'Device power/volume/input control commands over sideband', kind: 'sideband' },
    ],
  },

  'mhl-alt-mode': {
    id: 'mhl-alt-mode',
    title: 'MHL / superMHL Signaling',
    subtitle: 'eCBUS control channel + high-speed A/V differential lanes + charging',
    signaling: '1–6 high-speed A/V differential lanes + eCBUS bidirectional sideband',
    framing: 'Packed-pixel / 24-bit A/V frames + simultaneous USB/HID over eCBUS',
    flowControl: 'eCBUS register discovery, HDCP 2.2 authentication & remote control (RCP)',
    hostLabel: 'Source (Mobile / Host)',
    deviceLabel: 'MHL Display / TV',
    summary:
      'Negotiated via USB PD VDM (on USB-C) or MHL ID detection (on 11-pin Micro-USB / superMHL), carrying uncompressed 4K/8K A/V lanes while eCBUS handles discovery, remote control, and simultaneous device charging.',
    steps: [
      { phase: 'Mode Entry', dir: 'host-to-device', command: 'PD Enter Mode / MHL ID Detect', detail: 'Identifies MHL / superMHL sink & switches pins to A/V mode', kind: 'sideband' },
      { phase: 'Control Bring-Up', dir: 'bidirectional', command: 'eCBUS Discovery & EDID / HDCP', detail: 'Exchanges device capabilities, EDID & HDCP authentication', kind: 'control' },
      { phase: 'A/V Transport', dir: 'host-to-device', command: 'High-Speed A/V Lanes (up to 36 Gbps)', detail: 'Streams video & surround audio over 1–6 differential lanes', kind: 'data' },
      { phase: 'Back-Channel & Power', dir: 'device-to-host', command: 'eCBUS RCP/USB + Charging VBUS', detail: 'TV remote/HID input & up to 40W charging sent back to source', kind: 'handshake' },
    ],
  },

  virtuallink: {
    id: 'virtuallink',
    title: 'VirtualLink Alt Mode (VR over USB-C)',
    subtitle: '4× HBR3 DisplayPort lanes + simultaneous USB 3.2 + 27 W power',
    signaling: '4× HBR3 DP lanes (25.92 Gbps) + dedicated USB 3.2 SuperSpeed on repurposed pins',
    framing: 'Simultaneous DisplayPort 1.4 video + low-latency USB 3.2 camera/tracking data',
    flowControl: 'USB PD Alt Mode entry + DP AUX CH training + USB 3.2 credit-based bursts',
    hostLabel: 'Host GPU (USB-C)',
    deviceLabel: 'VR Headset',
    summary:
      'Designed specifically for VR headsets: USB PD configures all 4 high-speed pairs for HBR3 DisplayPort while routing USB 3.2 camera/sensor data and 27 W power over the same cable (abandoned in 2020).',
    steps: [
      { phase: 'PD Negotiation', dir: 'host-to-device', command: 'PD Discover SVID → Enter VirtualLink', detail: 'Enters VirtualLink Alt Mode & negotiates 27 W power contract', kind: 'sideband' },
      { phase: 'Display Bring-Up', dir: 'bidirectional', command: 'AUX CH → 4× HBR3 Link Training', detail: 'Configures 25.92 Gbps DisplayPort 1.4 main link to VR panels', kind: 'link' },
      { phase: 'Simultaneous Streams', dir: 'host-to-device', command: '4× HBR3 Video Frames → Headset', detail: 'High-refresh stereoscopic display stream with DSC/HDR', kind: 'data' },
      { phase: 'Sensor Return', dir: 'device-to-host', command: 'USB 3.2 Tracking / Camera DP Bursts', detail: 'Low-latency 6DoF tracking & pass-through camera feeds back to GPU', kind: 'data' },
    ],
  },

  'debug-accessory': {
    id: 'debug-accessory',
    title: 'USB-C Debug Accessory Mode',
    subtitle: 'CC1/CC2 identical termination (Rd/Rd or Rp/Rp) → SWD / JTAG / UART',
    signaling: 'Static DC detection on CC1 & CC2 (no PD required); vendor-defined debug pins',
    framing: 'Direct hardware debug buses (SWD, JTAG, UART console, trace) on SBU & SS pins',
    flowControl: 'Target board-specific debug protocol (CMSIS-DAP / JTAG TAP / UART)',
    hostLabel: 'Debug Probe',
    deviceLabel: 'Target Device',
    summary:
      'Entered when both CC1 and CC2 see the same termination (Rd/Rd or Rp/Rp). Orientation is determined by slight resistor asymmetry, and the target muxes internal SWD, JTAG, or UART debug lines onto the USB-C receptacle.',
    steps: [
      { phase: 'CC Detection', dir: 'bidirectional', command: 'CC1 & CC2 = Rd/Rd (or Rp/Rp)', detail: 'Both CC pins pulled the same way signals Debug Accessory Mode', kind: 'sideband' },
      { phase: 'Pin Remap', dir: 'device-to-host', command: 'Mux SBU & SS → SWD / JTAG / UART', detail: 'Target exposes internal debug/console pins on USB-C receptacle', kind: 'link' },
      { phase: 'Debug Session', dir: 'bidirectional', command: 'SWD / JTAG / UART Console Traffic', detail: 'Probe flashes firmware, halts CPU, or reads serial kernel logs', kind: 'data' },
    ],
  },

  'audio-accessory': {
    id: 'audio-accessory',
    title: 'USB-C Audio Adapter Accessory Mode',
    subtitle: 'Passive analog 3.5 mm audio routed via Ra/Ra detection (deprecated R2.3)',
    signaling: 'Analog baseband audio on D+ (Right), D− (Left), and SBU1/SBU2 (Mic / AGND)',
    framing: 'No digital packets — pure passive analog electrical pass-through',
    flowControl: 'Detected when both CC1 and CC2 see Ra (≤ 1.2 kΩ to GND)',
    hostLabel: 'USB-C Host (Phone)',
    deviceLabel: 'Passive 3.5 mm Adapter',
    summary:
      'Detected when both CC1 and CC2 are pulled low with Ra resistors. The host disconnects USB data transceivers and switches its internal analog DAC/ADC onto D+/D− and SBU pins. Deprecated in Type-C Release 2.3.',
    steps: [
      { phase: 'CC Detection', dir: 'device-to-host', command: 'CC1 = Ra & CC2 = Ra (≤ 1.2 kΩ)', detail: 'Both CC pins pulled to GND via Ra signals passive audio adapter', kind: 'sideband' },
      { phase: 'Analog Switch', dir: 'host-to-device', command: 'Mux D+/D− → Analog Right / Left', detail: 'Host connects internal audio DAC to D+ (R) and D− (L)', kind: 'link' },
      { phase: 'Mic & Ground', dir: 'bidirectional', command: 'SBU1 / SBU2 ↔ Mic + Analog GND', detail: 'Host detects plug polarity and routes headset microphone & AGND', kind: 'data' },
    ],
  },

  gpmi: {
    id: 'gpmi',
    title: 'GPMI (General Purpose Media Interface)',
    subtitle: 'All-in-one AV, data, control & high-power fabric (96G Type-C / 192G Type-B)',
    signaling: 'High-speed multi-lane PAM/differential fabric + sideband control channel',
    framing: 'Unified packetized A/V (8K), data, HDMI-CEC-like control & up to 240W/480W power',
    flowControl: 'Sideband link discovery, bidirectional control plane & credit-based streams',
    hostLabel: 'GPMI Source',
    deviceLabel: 'GPMI Display / Sink',
    summary:
      'SUCA specification combining uncompressed 8K video, high-speed data, unified device control, and EPR/480W power over a single cable (Type-C Alt Mode up to 96 Gbps / 240 W; Type-B up to 192 Gbps / 480 W).',
    steps: [
      { phase: 'Discovery & Power', dir: 'bidirectional', command: 'Sideband / PD Link & Power Init', detail: 'Negotiates GPMI mode and power contract (240 W Type-C / 480 W Type-B)', kind: 'sideband' },
      { phase: 'Link Training', dir: 'bidirectional', command: 'Multi-Lane Training & Sync', detail: 'Establishes 96 Gbps (Type-C) or 192 Gbps (Type-B) fabric link', kind: 'link' },
      { phase: 'Unified Media', dir: 'host-to-device', command: '8K A/V + High-Speed Data Streams', detail: 'Carries uncompressed 8K video, audio & general data simultaneously', kind: 'data' },
      { phase: 'Control Plane', dir: 'bidirectional', command: 'Unified Control (CEC-like) + Return', detail: 'Bidirectional device control, HID & upstream data over same link', kind: 'control' },
    ],
  },

  'displayport-native': {
    id: 'displayport-native',
    title: 'DisplayPort Native (1.0 – 2.1)',
    subtitle: 'HPD → AUX CH DPCD Link Training → 1–4 lane Main Link video',
    signaling: 'AC-coupled differential Main Link (1–4 lanes, 8b/10b or 128b/132b) + 1 Mbps AUX CH',
    framing: 'Micro-packetized isochronous video/audio streams (MST supports multi-display)',
    flowControl: 'AUX CH DPCD register handshakes + Hot Plug Detect (HPD) IRQ pulses',
    hostLabel: 'DP Source (GPU)',
    deviceLabel: 'DP Sink (Monitor)',
    summary:
      'Packet-based display interface. When the sink asserts HPD, the source queries EDID and DPCD registers over the 1 Mbps AUX channel, performs Clock Recovery and Channel Equalization link training, then streams micro-packetized video.',
    steps: [
      { phase: 'Hot Plug & Discovery', dir: 'device-to-host', command: 'Assert HPD (Hot Plug Detect)', detail: 'Sink signals presence to GPU Source', kind: 'sideband' },
      { phase: 'AUX CH Queries', dir: 'bidirectional', command: 'AUX CH: Read DPCD & EDID', detail: '1 Mbps Manchester sideband reads max link rate, lanes & resolutions', kind: 'control' },
      { phase: 'Link Training', dir: 'host-to-device', command: 'TPS1 (Clock Recovery) → TPS2–4 (EQ)', detail: 'Source sends training patterns; Sink reports lane lock via AUX CH', kind: 'link' },
      { phase: 'Main Link Stream', dir: 'host-to-device', command: 'Micro-Packet Video + Audio (1–4 Lanes)', detail: 'Streams up to 77.37 Gbps (UHBR 20 × 4 lanes) with optional MST/DSC', kind: 'data' },
    ],
  },

  esatap: {
    id: 'esatap',
    title: 'eSATAp (Combo eSATA + USB)',
    subtitle: 'Parallel SATA OOB/FIS transport alongside standard USB 2.0/3.0',
    signaling: 'Independent SATA TX±/RX± pairs (up to 6 Gbps) + separate USB D+/D− contacts',
    framing: 'SATA Frame Information Structures (FIS) on SATA pins; USB packets on USB pins',
    flowControl: 'SATA OOB speed negotiation (COMRESET/COMINIT/COMWAKE) + R_OK/R_ERR',
    hostLabel: 'eSATAp Host',
    deviceLabel: 'Drive / USB Device',
    summary:
      'Physically combines eSATA and USB contacts in one receptacle. An eSATA drive uses SATA out-of-band (OOB) negotiation and FIS command frames, while a USB plug uses the USB 2.0/3.0 pins.',
    steps: [
      { phase: 'SATA OOB Handshake', dir: 'host-to-device', command: 'COMRESET (OOB Burst)', detail: 'Host resets SATA PHY on S2/S3 TX pair', kind: 'link' },
      { phase: 'SATA OOB Handshake', dir: 'device-to-host', command: 'COMINIT → COMWAKE', detail: 'Drive replies; both sides align & negotiate 1.5 / 3 / 6 Gbps', kind: 'link' },
      { phase: 'SATA Command', dir: 'host-to-device', command: 'Register H2D FIS (ATA Command)', detail: 'Host issues read/write/NCQ command frame to storage drive', kind: 'control' },
      { phase: 'SATA Data', dir: 'bidirectional', command: 'Data FIS ↔ DMA Activate / Set Bits', detail: 'High-speed storage blocks up to 6 Gbps (or USB on U1–U4 pins)', kind: 'data' },
    ],
  },

  lightning: {
    id: 'lightning',
    title: 'Apple Lightning (USB 2.0 / 3.0 + ID Mux)',
    subtitle: 'ID0/ID1 orientation & accessory auth → dynamic lane assignment',
    signaling: 'Reversible 8-pin blade; ID0/ID1 serial control + 2 differential lanes (L0/L1)',
    framing: 'Dynamic pin muxing into USB 2.0 High-Speed (480 Mbps) or USB 3.0 (iPad Pro)',
    flowControl: 'Controller auth over ID0/ID1 followed by standard USB 2.0/3.0 protocol',
    hostLabel: 'Apple Device / Host',
    deviceLabel: 'Lightning Cable / Acc.',
    summary:
      'When plugged in, Apple’s Tristar/Hydra controller communicates over ID0/ID1 to detect cable orientation and authenticate the cable chip, then dynamically muxes Lane 0/1 to USB 2.0 High-Speed (or USB 3.0 on 2015–2017 iPad Pro).',
    steps: [
      { phase: 'Orientation & Auth', dir: 'bidirectional', command: 'ID0 / ID1 Serial Wake & Query', detail: 'Detects plug side & authenticates cable/accessory chip', kind: 'sideband' },
      { phase: 'Dynamic Pin Mux', dir: 'host-to-device', command: 'Configure Lane 0 / Lane 1 Role', detail: 'Assigns differential lanes to USB 2.0 D+/D− (or USB 3 on iPad Pro)', kind: 'control' },
      { phase: 'USB Transport', dir: 'bidirectional', command: 'USB 2.0 Chirp → SOF / Bulk / Control', detail: 'Runs standard 480 Mbps USB 2.0 (or 5 Gbps USB 3) over muxed lanes', kind: 'data' },
    ],
  },

  'proprietary-undisclosed': {
    id: 'proprietary-undisclosed',
    title: 'Proprietary / Undisclosed Wire Protocol',
    subtitle: 'Vendor-specific signaling without a published wire specification',
    signaling: 'Vendor-specific electrical signaling (undisclosed)',
    framing: 'Proprietary framing and command set not publicly documented',
    flowControl: 'Device-dependent handshake / authentication',
    summary:
      'The manufacturer has not published the wire-level packet format or command protocol for this interface.',
    steps: [
      { phase: 'Attach & Detect', dir: 'bidirectional', command: 'Accessory Presence / ID Detect', detail: 'Host detects attached proprietary accessory via contact/sense pin', kind: 'sideband' },
      { phase: 'Proprietary Exchange', dir: 'bidirectional', command: 'Undisclosed Vendor Commands', detail: 'Packet structure and transfer methods are not publicly documented', kind: 'control' },
    ],
  },
};

/** Maps any DataProtocol row to its wire-level Host ↔ Device diagram. */
export function protocolDiagramForData(spec: DataProtocol): ProtocolDiagram {
  const p = spec.protocol.toLowerCase();
  const m = spec.marketingName.toLowerCase();

  if (p.includes('usb4 gen 4')) return protocolDiagrams['usb4-gen4'];
  if (p.includes('usb4')) return protocolDiagrams['usb4-gen2-gen3'];
  if (p.includes('gen 1x2') || p.includes('gen 2x2') || p.includes('two superspeed pairs')) {
    return protocolDiagrams['usb3-dual-lane'];
  }
  if (p.includes('gen 2') || p.includes('usb 3.1 gen 2') || p.includes('usb 3.x')) {
    return protocolDiagrams['usb3-gen2x1'];
  }
  if (p.includes('thunderbolt 5')) return protocolDiagrams['thunderbolt-5'];
  if (p.includes('thunderbolt 3') || p.includes('thunderbolt 4')) return protocolDiagrams['thunderbolt-3-4'];
  if (p.includes('thunderbolt 1') || p.includes('thunderbolt 2')) return protocolDiagrams['thunderbolt-1-2'];
  if (p.includes('gpmi')) return protocolDiagrams.gpmi;
  if (p.includes('supermhl')) return protocolDiagrams['mhl-alt-mode'];
  if (p.includes('displayport') && !p.includes('usb 3.0')) return protocolDiagrams['displayport-native'];
  if (p.includes('esata')) return protocolDiagrams.esatap;
  if (m.includes('lightning')) return protocolDiagrams.lightning;
  if (p.includes('undisclosed')) return protocolDiagrams['proprietary-undisclosed'];
  if (p.includes('usb 3.0') || p.includes('usb 3.2 gen 1x1')) return protocolDiagrams['usb3-gen1x1'];
  if (p.includes('low-speed')) return protocolDiagrams['usb1-low-speed'];
  if (p.includes('high-speed') || p === 'usb 2.0' || p.includes('usb 2.0 data') || p.includes('usb 2.0 (')) {
    return protocolDiagrams['usb2-high-speed'];
  }
  if (p.includes('full-speed') || p.includes('usb 1.1') || p.includes('usb 1.0') || p.includes('serial / usb') || p.includes('usb (device-dependent')) {
    return protocolDiagrams['usb1-full-speed'];
  }
  return protocolDiagrams['usb2-high-speed'];
}

/** Maps any USB-C AlternativeMode row to its wire-level Host ↔ Device diagram. */
export function protocolDiagramForAltMode(mode: AlternativeMode): ProtocolDiagram {
  const n = mode.name.toLowerCase();
  if (n.includes('thunderbolt 5')) return protocolDiagrams['thunderbolt-5'];
  if (n.includes('thunderbolt 3') || n.includes('thunderbolt 4')) return protocolDiagrams['thunderbolt-3-4'];
  if (n.includes('displayport')) return protocolDiagrams['dp-alt-mode'];
  if (n.includes('hdmi')) return protocolDiagrams['hdmi-alt-mode'];
  if (n.includes('mhl')) return protocolDiagrams['mhl-alt-mode'];
  if (n.includes('virtuallink')) return protocolDiagrams.virtuallink;
  if (n.includes('debug')) return protocolDiagrams['debug-accessory'];
  if (n.includes('audio')) return protocolDiagrams['audio-accessory'];
  if (n.includes('gpmi')) return protocolDiagrams.gpmi;
  return protocolDiagrams['dp-alt-mode'];
}
