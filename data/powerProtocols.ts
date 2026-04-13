import type { PowerProtocol } from './types';
import {
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
} from './connectors';

const allConnectors = [
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
];

// ─── Standard Power Protocols ─────────────────────────────────────────────────

export const usb_1 = {
  year: '1996',
  protocol: 'USB 1\n(Protocol Default Power)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '500mA',
  compatibleConnectors: allConnectors,
  color: '#6B7280',
} as const satisfies PowerProtocol;

export const usb_2 = {
  year: '2000',
  protocol: 'USB 2\n(Protocol Default Power)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '500mA',
  compatibleConnectors: allConnectors,
  color: '#9CA3AF',
} as const satisfies PowerProtocol;

export const usb_3 = {
  year: '2008',
  protocol: 'USB 3\n(Protocol Default Power)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '900mA',
  compatibleConnectors: allConnectors,
  color: '#93C5FD',
} as const satisfies PowerProtocol;

export const usb_BC_1_2 = {
  year: '2010',
  protocol: 'USB BC 1.2',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '1.5A',
  compatibleConnectors: allConnectors,
  color: '#60A5FA',
} as const satisfies PowerProtocol;

export const usb_PD_1_0 = {
  year: '2012',
  protocol: 'USB PD 1.0',
  vendor: 'USB-IF',
  voltages: '5V, 12V, 20V',
  maxAmperage: '5A',
  compatibleConnectors: allConnectors,
  color: '#34D399',
} as const satisfies PowerProtocol;

export const usb_PD_2_0 = {
  year: '2014',
  protocol: 'USB PD 2.0',
  vendor: 'USB-IF',
  voltages: 
    '5V, 9V, 15V, 20V\n\
    (12v removed)',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#FBBF24',
} as const satisfies PowerProtocol;

export const usb_PD_3_0 = {
  year: '2017',
  protocol: 'USB PD 3.0',
  vendor: 'USB-IF',
  voltages:
    '5V, 9V, 15V, 20V\n\
    Optional PPS 3.3V to 21V',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#F97316',
} as const satisfies PowerProtocol;

export const usb_PD_3_1_EPR = {
  year: '2021',
  protocol: 'USB PD 3.1 (EPR)',
  vendor: 'USB-IF',
  voltages:
    '5V, 9V, 15V, 20V, 28V\n\
    Optional PPS (<=100w): 3.3V to 21V \n\
    Optional AVS (>=100w): 15V to 28V - AVS Optional: 36V and/or 48V',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#EF4444',
} as const satisfies PowerProtocol;

// ─── Proprietary Power Protocols ─────────────────────────────────────────────

export const oppoVooc = {
  year: '2014',
  protocol: 'VOOC / Dash Charge',
  vendor: 'OPPO / OnePlus',
  voltages: '5V',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#86EFAC',
} as const satisfies PowerProtocol;

export const qc2 = {
  year: '2014',
  protocol: 'Quick Charge 2.0',
  vendor: 'Qualcomm',
  voltages: '5V, 9V, 12V, 20V',
  maxAmperage: '2A',
  compatibleConnectors: [usbTypeC],
  color: '#EF4444',
} as const satisfies PowerProtocol;

export const samsungAfc = {
  year: '2015',
  protocol: 'Adaptive Fast Charging',
  vendor: 'Samsung',
  voltages: '5V, 9V',
  maxAmperage: '2A',
  compatibleConnectors: [usbMicroB2, usbTypeC],
  color: '#93C5FD',
} as const satisfies PowerProtocol;

export const mediatekPe3 = {
  year: '2016',
  protocol: 'Pump Express 3.0',
  vendor: 'MediaTek',
  voltages: '3-6V',
  maxAmperage: '8A',
  compatibleConnectors: [usbTypeC],
  color: '#A78BFA',
} as const satisfies PowerProtocol;

export const qc3 = {
  year: '2016',
  protocol: 'Quick Charge 3.0',
  vendor: 'Qualcomm',
  voltages: '3.6-20V',
  maxAmperage: '2A',
  compatibleConnectors: [usbTypeC],
  color: '#DC2626',
} as const satisfies PowerProtocol;

export const appleFastCharge = {
  year: '2017',
  protocol: 'Apple Fast Charge',
  vendor: 'Apple',
  voltages: '5V, 9V, 15V, 20V, 28V',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#9CA3AF',
} as const satisfies PowerProtocol;

export const huaweiScp = {
  year: '2017',
  protocol: 'SuperCharge (SCP)',
  vendor: 'Huawei',
  voltages: '3.4-5.5V',
  maxAmperage: '6A',
  compatibleConnectors: [usbTypeC],
  color: '#FCD34D',
} as const satisfies PowerProtocol;

export const qc4Plus = {
  year: '2018',
  protocol: 'Quick Charge 4+',
  vendor: 'Qualcomm',
  voltages: '5V, 9V',
  maxAmperage: '3A',
  compatibleConnectors: [usbTypeC],
  color: '#B91C1C',
} as const satisfies PowerProtocol;

export const oppoSuperVooc = {
  year: '2019',
  protocol: 'SuperVOOC / Warp 65T',
  vendor: 'OPPO / OnePlus',
  voltages: '10V',
  maxAmperage: '6.5A',
  compatibleConnectors: [usbTypeC],
  color: '#22C55E',
} as const satisfies PowerProtocol;

export const qc5 = {
  year: '2020',
  protocol: 'Quick Charge 5',
  vendor: 'Qualcomm',
  voltages: '3.3-20V',
  maxAmperage: '5A',
  compatibleConnectors: [usbTypeC],
  color: '#7F1D1D',
} as const satisfies PowerProtocol;

export const samsungSfc = {
  year: '2021',
  protocol: '45W Super Fast Charging',
  vendor: 'Samsung',
  voltages: '11V',
  maxAmperage: '4.05A',
  compatibleConnectors: [usbTypeC],
  color: '#3B82F6',
} as const satisfies PowerProtocol;

export const xiaomiHyperCharge = {
  year: '2021',
  protocol: 'HyperCharge',
  vendor: 'Xiaomi',
  voltages: '20V',
  maxAmperage: '6A',
  compatibleConnectors: [usbTypeC],
  color: '#F97316',
} as const satisfies PowerProtocol;

// ─── Ordered Lists ────────────────────────────────────────────────────────────

export const powerProtocols: PowerProtocol[] = [
  usb_1,
  usb_2,
  usb_3,
  usb_BC_1_2,
  usb_PD_1_0,
  usb_PD_2_0,
  usb_PD_3_0,
  usb_PD_3_1_EPR,
];

export const proprietaryPowerProtocols: PowerProtocol[] = [
  qc2,
  qc3,
  qc4Plus,
  qc5,
  appleFastCharge,
  samsungAfc,
  samsungSfc,
  oppoVooc,
  oppoSuperVooc,
  huaweiScp,
  xiaomiHyperCharge,
  mediatekPe3,
];
