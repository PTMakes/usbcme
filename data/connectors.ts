import type { Connector } from './types';

// ─── Standard Connectors ─────────────────────────────────────────────────────
// Note: usbTypeA1 originally had Color(0x00861414) in Flutter — zero alpha (transparent).
// Treated as opaque #861414 here since a transparent color chip serves no purpose.

export const usbTypeA1 = {
  id: 'usb-type-a-1',
  name: 'USB Type-A 1',
  yearCreated: '1996',
  imagePath: '/images/connectors/1996_USB_Type-A_1.svg',
  imageAuthor: 'Nicola02nb',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-A_receptacle_White.svg',
  color: '#861414',
} as const satisfies Connector;

export const usbTypeB1 = {
  id: 'usb-type-b-1',
  name: 'USB Type-B 1',
  yearCreated: '1996',
  imagePath: '/images/connectors/1996_USB_Type-B_1.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-B_receptacle.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbTypeA2 = {
  id: 'usb-type-a-2',
  name: 'USB Type-A 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Type-A_2.svg',
  imageAuthor: 'Nicola02nb',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-A_receptacle_Black.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbTypeB2 = {
  id: 'usb-type-b-2',
  name: 'USB Type-B 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Type-B_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-B_receptacle.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbMiniB2 = {
  id: 'usb-mini-b-2',
  name: 'USB Mini-B 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Mini-B_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-B_receptacle.svg',
  color: '#10B981',
} as const satisfies Connector;

export const usbMiniA2 = {
  id: 'usb-mini-a-2',
  name: 'USB Mini-A 2',
  yearCreated: '2001',
  imagePath: '/images/connectors/2001_USB_Mini-A_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-A_receptacle.svg',
  color: '#059669',
} as const satisfies Connector;

export const usbMiniAB2 = {
  id: 'usb-mini-ab-2',
  name: 'USB Mini-AB 2',
  yearCreated: '2001',
  imagePath: '/images/connectors/2001_USB_Mini-AB_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-AB_receptacle.svg',
  color: '#0D9488',
} as const satisfies Connector;

export const usbMicroA2 = {
  id: 'usb-micro-a-2',
  name: 'USB Micro-A 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-A_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro-A.svg',
  color: '#60A5FA',
} as const satisfies Connector;

export const usbMicroAB2 = {
  id: 'usb-micro-ab-2',
  name: 'USB Micro-AB 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-AB_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro-AB_receptacle.svg',
  color: '#818CF8',
} as const satisfies Connector;

export const usbMicroB2 = {
  id: 'usb-micro-b-2',
  name: 'USB Micro-B 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-B_2.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro_B_receptacle_pinout.svg',
  color: '#3B82F6',
} as const satisfies Connector;

export const usbTypeA3 = {
  id: 'usb-type-a-3',
  name: 'USB Type-A 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Type-A_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Type-A_receptacle_blue.svg',
  color: '#3B82F6',
} as const satisfies Connector;

export const usbTypeB3 = {
  id: 'usb-type-b-3',
  name: 'USB Type-B 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Type-B_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Type-B_receptacle_blue.svg',
  color: '#8B5CF6',
} as const satisfies Connector;

export const usbMicroA3 = {
  id: 'usb-micro-a-3',
  name: 'USB Micro-A 3',
  yearCreated: '2010',
  imagePath: '/images/connectors/2010_USB_Micro-A_3.svg',
  imageAuthor: 'Niridya',
  imageLicense: 'CC0 1.0 (Public Domain)',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Micro-A.svg',
  color: '#4F46E5',
} as const satisfies Connector;

export const usbMicroAB3 = {
  id: 'usb-micro-ab-3',
  name: 'USB Micro-AB 3',
  yearCreated: '2010',
  imagePath: '/images/connectors/2010_USB_Micro-AB_3.svg',
  imageAuthor: 'Rbalieiro',
  imageLicense: 'CC0 1.0 (Public Domain)',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_micro_AB_SuperSpeed.svg',
  color: '#7C3AED',
} as const satisfies Connector;

export const usbMicroB3 = {
  id: 'usb-micro-b-3',
  name: 'USB Micro-B 3',
  yearCreated: '2010',
  imagePath: '/images/connectors/2010_USB_Micro-B_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Micro-B_receptacle.svg',
  color: '#2563EB',
} as const satisfies Connector;

export const usbTypeC = {
  id: 'usb-type-c',
  name: 'USB Type-C',
  yearCreated: '2014',
  imagePath: '/images/connectors/2014_USB_Type-C.svg',
  imageAuthor: 'Chindi.ap',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-C_Receptacle_Pinout.svg',
  color: '#00D4FF',
} as const satisfies Connector;

// ─── Proprietary Connectors ───────────────────────────────────────────────────

export const miniDisplayPort = {
  id: 'mini-displayport',
  name: 'Mini-DisplayPort',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_Mini-DisplayPort.svg',
  imageAuthor: 'Tosaka',
  imageLicense: 'CC BY 3.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:Mini_DisplayPort_(connector).PNG',
  color: '#EC4899',
} as const satisfies Connector;

// ─── Ordered Lists ────────────────────────────────────────────────────────────

export const connectors: Connector[] = [
  usbTypeA1,
  usbTypeB1,
  usbMiniB2,
  usbTypeA2,
  usbTypeB2,
  usbMiniA2,
  usbMiniAB2,
  usbMicroA2,
  usbMicroAB2,
  usbMicroB2,
  usbTypeA3,
  usbTypeB3,
  usbMicroA3,
  usbMicroAB3,
  usbMicroB3,
  usbTypeC,
];

export const proprietaryConnectors: Connector[] = [miniDisplayPort];
