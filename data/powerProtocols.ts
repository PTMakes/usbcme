import type { PowerProtocol } from './types';
import {
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  usbPdStandardA, usbPdStandardB, usbPdMicro, usbTypeCUsb2, usbTypeCPowerOnly,
  displayPort, magSafe1, magSafe2, magSafe3, motherboardUsbTypeEKeyBHeader, superMhl, surfaceConnect, usbPogoMagnetic,
  eSataP, gpmiTypeB, htcExtUsb, miniDisplayPort, motherboardUsb3Header, motherboardUsbTypeEHeader, motorolaEmu, poweredUsb, samsung11PinMicroUsb, sonyMultiPort, tta24Pin,
} from './connectors';

const allConnectors = [
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  usbPdStandardA, usbPdStandardB, usbPdMicro, usbTypeCUsb2,
];

const usb3Connectors = [
  usbTypeA3, usbTypeB3, usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  usbPdStandardA, usbPdStandardB, usbPdMicro,
];

const typeCConnectors = [usbTypeC, usbTypeCUsb2, usbTypeCPowerOnly];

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
  compatibleConnectors: usb3Connectors,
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

export const usbTypeCCurrent = {
  year: '2014',
  protocol: 'USB Type-C Current (CC advertisement)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '3A',
  source: 'https://www.usb.org/sites/default/files/USB%20Type-C%20Spec%20R2.0%20-%20August%202019.pdf',
  compatibleConnectors: typeCConnectors,
  color: '#38BDF8',
} as const satisfies PowerProtocol;

export const usb_PD_1_0 = {
  year: '2012',
  protocol: 'USB PD 1.0\n(PD Standard-A / B)',
  vendor: 'USB-IF',
  voltages: '5V, 12V, 20V',
  maxAmperage: '5A',
  compatibleConnectors: [usbPdStandardA, usbPdStandardB],
  color: '#34D399',
} as const satisfies PowerProtocol;

export const usb_PD_1_0_Micro = {
  year: '2012',
  protocol: 'USB PD 1.0\n(PD Micro)',
  vendor: 'USB-IF',
  voltages: '5V, 12V, 20V',
  maxAmperage: '3A',
  compatibleConnectors: [usbPdMicro],
  color: '#34D399',
} as const satisfies PowerProtocol;

export const usb_PD_2_0 = {
  year: '2014',
  protocol: 'USB PD 2.0',
  vendor: 'USB-IF',
  voltages: 
    '5V, 9V, 15V, 20V\n\
    (12V optional under later power rules)',
  maxAmperage: '5A',
  compatibleConnectors: typeCConnectors,
  color: '#FBBF24',
} as const satisfies PowerProtocol;

export const usb_PD_3_0 = {
  year: '2015',
  protocol: 'USB PD 3.0',
  vendor: 'USB-IF',
  voltages:
    '5V, 9V, 15V, 20V\n\
    Optional PPS 3.3V to 21V',
  maxAmperage: '5A',
  maxWatts: 100, // PPS reaches 21V, but the power limit stays at 100W
  compatibleConnectors: typeCConnectors,
  color: '#F97316',
} as const satisfies PowerProtocol;

export const usb_PD_3_1_EPR = {
  year: '2021',
  protocol: 'USB PD 3.1 (EPR)',
  vendor: 'USB-IF',
  voltages:
    '5V, 9V, 15V, 20V, 28V, 36V, 48V\n\
    Optional PPS (<=100w): 3.3V to 21V \n\
    Optional EPR AVS: 15V to 28V \n\
    AVS Optional: up to 36V and/or 48V',
  maxAmperage: '5A',
  compatibleConnectors: typeCConnectors,
  color: '#EF4444',
} as const satisfies PowerProtocol;

export const usb_PD_3_2 = {
  year: '2023',
  protocol: 'USB PD 3.2',
  vendor: 'USB-IF',
  voltages:
    '5V, 9V, 15V, 20V, 28V, 36V, 48V\n\
    SPR AVS: 9V to 20V\n\
    EPR AVS: 15V to 48V',
  maxAmperage: '5A',
  compatibleConnectors: typeCConnectors,
  color: '#DC2626',
} as const satisfies PowerProtocol;

// ─── Proprietary Power Protocols ─────────────────────────────────────────────

export const oppoVooc = {
  year: '2014',
  protocol: 'VOOC / Dash Charge (original generation)',
  vendor: 'OPPO / OnePlus',
  voltages: '5V',
  maxAmperage: '4.5A (VOOC); 4A (Dash)',
  maxWatts: 22.5,
  source: 'https://www.oppo.com/content/dam/oppo/en/mkt/newsroom/story/flash-charging-technical-pape/OPPO%20Flash%20Charging%20Technical%20Paper.pdf',
  compatibleConnectors: [usbMicroB2, usbTypeC],
  color: '#86EFAC',
} as const satisfies PowerProtocol;

export const qc2 = {
  year: '2014',
  protocol: 'Quick Charge 2.0 (Class B, 60W profile)',
  vendor: 'Qualcomm',
  voltages: '5V, 9V, 12V; Class B adds 20V',
  maxAmperage: '3A (60W profile)',
  maxWatts: 60,
  source: 'https://www.qualcomm.com/news/onq/2015/06/qualcomm-quick-charge-20-technology-explained',
  compatibleConnectors: [usbTypeA2, usbTypeA3, usbMicroB2, usbTypeC],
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
  protocol: 'Pump Express 3.0 (5A+ direct-charge current)',
  vendor: 'MediaTek',
  voltages: '3-6V',
  maxAmperage: 'Not published',
  maxWatts: null,
  source: 'https://i.mediatek.com/hubfs/MtkSpecSheet_v2.pdf',
  compatibleConnectors: [usbTypeC],
  color: '#A78BFA',
} as const satisfies PowerProtocol;

export const qc3 = {
  year: '2016',
  protocol: 'Quick Charge 3.0 (typical Class A profile)',
  vendor: 'Qualcomm',
  voltages: '3.6-12V (Class B up to 20V)',
  maxAmperage: '3A (typical Class A)',
  maxWatts: 18,
  source: 'https://www.graniteriverlabs.com/en-us/technical-blog/qualcomm-quickcharge-qc2-qc3',
  compatibleConnectors: [usbTypeA2, usbTypeA3, usbMicroB2, usbTypeC],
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
  year: '2016',
  protocol: 'SuperCharge (SCP, original 22.5W generation)',
  vendor: 'Huawei',
  voltages: '4.5V (5A), 5V (4.5A)',
  maxAmperage: '5A',
  maxWatts: 22.5,
  source: 'https://www.vmallworld.com/original-huawei-supercharge-charger-3-usb-port-max-22-5w.html',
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
  protocol: 'SuperVOOC / Warp Charge 65 (65W generation)',
  vendor: 'OPPO / OnePlus',
  voltages: '10V',
  maxAmperage: '6.5A',
  source: 'https://www.oneplus.in/product/oneplus-warp-charge-65-power-adapter',
  compatibleConnectors: [usbTypeC],
  color: '#22C55E',
} as const satisfies PowerProtocol;

export const qc5 = {
  year: '2020',
  protocol: 'Quick Charge 5 (100W+ platform)',
  vendor: 'Qualcomm',
  voltages: 'Adapter-dependent',
  maxAmperage: 'Adapter-dependent',
  maxWatts: null,
  source: 'https://www.qualcomm.com/news/releases/2020/07/qualcomm-announces-worlds-fastest-commercial-charging-solution-quick-charge',
  compatibleConnectors: [usbTypeC],
  color: '#7F1D1D',
} as const satisfies PowerProtocol;

export const samsungSfc = {
  year: '2021',
  protocol: '45W Super Fast Charging',
  vendor: 'Samsung',
  voltages: 'PPS 3.3-11V (4.05A), 3.3-16V (2.8A), 3.3-21V (2.1A)',
  maxAmperage: '4.05A',
  maxWatts: 45,
  source: 'https://www.samsung.com/sg/mobile-accessories/45w-power-adapter-black-ep-t4510xbeggb/',
  compatibleConnectors: [usbTypeC],
  color: '#3B82F6',
} as const satisfies PowerProtocol;

export const xiaomiHyperCharge = {
  year: '2021',
  protocol: 'HyperCharge (120W Type-A charger)',
  vendor: 'Xiaomi',
  voltages: '5V, 9V, 11V, 20V',
  maxAmperage: '6A',
  maxWatts: 120,
  source: 'https://www.mi.com/global/product/xiaomi-120w-charging-combo-type-a/specs/',
  compatibleConnectors: [usbTypeA2, usbTypeC],
  color: '#F97316',
} as const satisfies PowerProtocol;

// ─── Proprietary Connector Power Protocols ────────────────────────────────────

export const pp_poweredUsb = {
  year: '1998',
  protocol: 'PoweredUSB (sustained host supply)',
  vendor: 'IBM / NCR / Microsoft / Berg',
  voltages: '5V (1.5A), 12V (1.5A), 24V (2.3A)',
  maxAmperage: '2.3A',
  compatibleConnectors: [poweredUsb],
  color: '#B45309',
} as const satisfies PowerProtocol;

export const pp_tta24Pin = {
  year: '2001',
  protocol: 'TTA 24-Pin Charging (current unconfirmed)',
  vendor: 'TTA',
  voltages: '5V',
  maxAmperage: 'Not confirmed',
  maxWatts: null,
  compatibleConnectors: [tta24Pin],
  color: '#0EA5E9',
} as const satisfies PowerProtocol;

export const pp_motorolaEmu = {
  year: 'c. 2004',
  protocol: 'EMU (Mini-USB contact rating)',
  vendor: 'Motorola',
  voltages: '5V',
  maxAmperage: '1A',
  compatibleConnectors: [motorolaEmu],
  color: '#0F766E',
} as const satisfies PowerProtocol;

export const pp_htcExtUsb = {
  year: '2006',
  protocol: 'ExtUSB (Mini-USB contact rating)',
  vendor: 'HTC',
  voltages: '5V',
  maxAmperage: '1A',
  compatibleConnectors: [htcExtUsb],
  color: '#65A30D',
} as const satisfies PowerProtocol;

export const pp_eSataP = {
  year: '2008',
  protocol: 'eSATAp 5V (USB contact rating; 12V unrated)',
  vendor: 'Vendor-specific',
  voltages: '5V',
  maxAmperage: '1.5A',
  compatibleConnectors: [eSataP],
  color: '#DC2626',
} as const satisfies PowerProtocol;

export const pp_thunderboltBusPower = {
  year: '2011',
  protocol: 'Thunderbolt 1/2 Bus Power (spec)',
  vendor: 'Intel / Apple',
  voltages: '18V',
  maxAmperage: '550mA',
  compatibleConnectors: [miniDisplayPort],
  color: '#EC4899',
} as const satisfies PowerProtocol;

export const pp_mbUsb3Header = {
  year: '2010',
  protocol: 'USB 3.0 Header (2 × 1.5A VBUS pins, unconfirmed)',
  vendor: 'Intel',
  voltages: '5V',
  maxAmperage: '3A',
  compatibleConnectors: [motherboardUsb3Header],
  color: '#2563EB',
} as const satisfies PowerProtocol;

export const pp_samsung11Pin = {
  year: '2012',
  protocol: 'Samsung 11-Pin (Micro-USB contact rating)',
  vendor: 'Samsung',
  voltages: '5V',
  maxAmperage: '1.8A',
  compatibleConnectors: [samsung11PinMicroUsb],
  color: '#1D4ED8',
} as const satisfies PowerProtocol;

export const pp_sonyMulti = {
  year: 'c. 2013',
  protocol: 'Sony Multi Port (Micro-USB contact rating)',
  vendor: 'Sony',
  voltages: '5V',
  maxAmperage: '1.8A',
  compatibleConnectors: [sonyMultiPort],
  color: '#F59E0B',
} as const satisfies PowerProtocol;

export const pp_mbTypeEHeader = {
  year: '2017',
  protocol: 'USB Type-E Header (Key-A, 3A minimum rating)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '3A',
  compatibleConnectors: [motherboardUsbTypeEHeader],
  color: '#06B6D4',
} as const satisfies PowerProtocol;

export const pp_gpmiTypeB = {
  year: '2025',
  protocol: 'GPMI Type-B',
  vendor: 'SUCA',
  voltages: 'Not published',
  maxAmperage: 'Not published',
  maxWatts: 480,
  compatibleConnectors: [gpmiTypeB],
  color: '#E11D48',
} as const satisfies PowerProtocol;

export const pp_displayPort = {
  year: '2006',
  protocol: 'DisplayPort DP_PWR pin',
  vendor: 'VESA',
  voltages: '3.3V',
  maxAmperage: '500mA',
  compatibleConnectors: [displayPort],
  color: '#F472B6',
} as const satisfies PowerProtocol;

export const pp_magSafe1 = {
  year: '2006',
  protocol: 'MagSafe (85W adapter)',
  vendor: 'Apple',
  voltages: '18.5V',
  maxAmperage: '4.6A',
  maxWatts: 85,
  compatibleConnectors: [magSafe1],
  color: '#CBD5E1',
} as const satisfies PowerProtocol;

export const pp_magSafe2 = {
  year: '2012',
  protocol: 'MagSafe 2 (85W adapter)',
  vendor: 'Apple',
  voltages: '20V',
  maxAmperage: '4.25A',
  compatibleConnectors: [magSafe2],
  color: '#CBD5E1',
} as const satisfies PowerProtocol;

export const pp_magSafe3 = {
  year: '2021',
  protocol: 'MagSafe 3 (140W adapter)',
  vendor: 'Apple',
  voltages: '28V',
  maxAmperage: '5A',
  compatibleConnectors: [magSafe3],
  color: '#E2E8F0',
} as const satisfies PowerProtocol;

export const pp_surfaceConnect = {
  year: '2020',
  protocol: 'Surface Dock 2 (to host)',
  vendor: 'Microsoft',
  voltages: 'Not published',
  maxAmperage: 'Not published',
  maxWatts: 120,
  compatibleConnectors: [surfaceConnect],
  color: '#64748B',
} as const satisfies PowerProtocol;

export const pp_superMhl = {
  year: '2015',
  protocol: 'superMHL',
  vendor: 'MHL Consortium',
  voltages: '20V',
  maxAmperage: '2A',
  compatibleConnectors: [superMhl],
  color: '#8B5CF6',
} as const satisfies PowerProtocol;

export const pp_mbTypeEKeyBHeader = {
  year: '2017',
  protocol: 'USB Type-E Header (Key-B, 3A minimum rating)',
  vendor: 'USB-IF',
  voltages: '5V',
  maxAmperage: '3A',
  compatibleConnectors: [motherboardUsbTypeEKeyBHeader],
  color: '#22D3EE',
} as const satisfies PowerProtocol;

export const pp_usbPogo = {
  year: 'Varies',
  protocol: 'Magnetic Pogo-Pin USB (Multicomp Pro part)',
  vendor: 'Various manufacturers',
  voltages: '5V',
  maxAmperage: '1A',
  compatibleConnectors: [usbPogoMagnetic],
  color: '#A3E635',
} as const satisfies PowerProtocol;

// ─── Ordered Lists ────────────────────────────────────────────────────────────

export const powerProtocols: PowerProtocol[] = [
  usb_1,
  usb_2,
  usb_3,
  usb_BC_1_2,
  usbTypeCCurrent,
  usb_PD_1_0_Micro,
  usb_PD_1_0,
  usb_PD_2_0,
  usb_PD_3_0,
  usb_PD_3_1_EPR,
  usb_PD_3_2,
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
  pp_poweredUsb,
  pp_tta24Pin,
  pp_motorolaEmu,
  pp_htcExtUsb,
  pp_eSataP,
  pp_thunderboltBusPower,
  pp_mbUsb3Header,
  pp_samsung11Pin,
  pp_sonyMulti,
  pp_mbTypeEHeader,
  pp_gpmiTypeB,
  pp_displayPort,
  pp_magSafe1,
  pp_magSafe2,
  pp_magSafe3,
  pp_surfaceConnect,
  pp_superMhl,
  pp_mbTypeEKeyBHeader,
  pp_usbPogo,
];
