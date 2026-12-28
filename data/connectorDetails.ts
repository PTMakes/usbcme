import type { ConnectorDetails, ConnectorDoc, DocKind } from './types';

const doc = (kind: DocKind) => (label: string, url: string): ConnectorDoc => ({ kind, label, url });
const official = doc('official');
const manufacturer = doc('manufacturer');
const reference = doc('reference');

const wikipedia = (page: string) => reference('Wikipedia', `https://en.wikipedia.org/wiki/${page}`);
const pinout = (page: string) => reference('Pinout Guide', `https://pinoutguide.com/${page}_pinout.shtml`);

const usb20 = official('USB 2.0 Specification', 'https://www.usb.org/document-library/usb-20-specification');
const usb31Legacy = official(
  'USB 3.1 Legacy Cable and Connector Spec',
  'https://www.usb.org/document-library/usb-31-legacy-cable-and-connector-revision-10',
);
const typeC = official(
  'USB Type-C Cable and Connector Spec',
  'https://www.usb.org/usb-type-cr-cable-and-connector-specification',
);
const usbPd = official('USB Power Delivery Spec', 'https://www.usb.org/document-library/usb-power-delivery');
const frontPanel = official(
  'USB 3.1 Front-Panel Connector Document',
  'https://www.usb.org/document-library/usb-31usb-type-ctm-desktop-front-panel-cable-and-connector-implementation-document',
);
const vesa = official('VESA DisplayPort Standards', 'https://vesa.org/vesa-standards/');
const intelFrontPanel = official(
  'Intel Front Panel I/O Design Guide',
  'https://cdrdv2-public.intel.com/600569/600569-fpio-dg-rev1p1.pdf',
);
const appleMagSafe = official('Apple: Identify your MagSafe adapter', 'https://support.apple.com/en-us/109509');
const cnxGpmi = reference(
  'CNX Software: GPMI overview',
  'https://www.cnx-software.com/2025/04/07/gpmi-is-a-chinese-alternative-to-hdmi-and-displayport-with-up-to-192-gbps-bandwidth-480w-power-delivery/',
);

const microUsbPackage = 'Dimensions are in the Micro-USB document inside the USB 2.0 download.';

/** Documentation and notes for each connector, keyed by connector id. */
export const connectorDetails: Readonly<Record<string, ConnectorDetails>> = {
  // ─── Standard ──────────────────────────────────────────────────────────────
  'usb-type-a-1': { docs: [usb20], note: 'Mechanically the same as USB 2.0 Type-A.' },
  'usb-type-b-1': { docs: [usb20], note: 'Mechanically the same as USB 2.0 Type-B.' },
  'usb-type-a-2': { docs: [usb20] },
  'usb-type-b-2': { docs: [usb20] },
  'usb-mini-b-2': { docs: [usb20] },
  'usb-mini-a-2': { docs: [usb20], deprecated: '2007' },
  'usb-mini-ab-2': { docs: [usb20], deprecated: '2007', note: 'Receptacle only. Accepts Mini-A and Mini-B plugs.' },
  'usb-micro-a-2': { docs: [usb20], note: `Plug only. Fits a Micro-AB receptacle. ${microUsbPackage}` },
  'usb-micro-ab-2': { docs: [usb20], note: `Receptacle only. Accepts Micro-A and Micro-B plugs. ${microUsbPackage}` },
  'usb-micro-b-2': { docs: [usb20], note: microUsbPackage },
  'usb-type-a-3': { docs: [usb31Legacy] },
  'usb-type-b-3': { docs: [usb31Legacy] },
  'usb-micro-a-3': { docs: [usb31Legacy], note: 'Plug only. Fits a USB 3 Micro-AB receptacle.' },
  'usb-micro-ab-3': { docs: [usb31Legacy], note: 'Receptacle only. Accepts Micro-A and Micro-B plugs.' },
  'usb-micro-b-3': { docs: [usb31Legacy] },
  'usb-pd-standard-a': { docs: [usbPd], note: 'Rated 5A (100W). Defined by USB PD 1.0.' },
  'usb-pd-standard-b': { docs: [usbPd], note: 'Rated 5A (100W). Defined by USB PD 1.0.' },
  'usb-pd-micro': {
    docs: [usbPd],
    note: 'Mechanically identical to standard Micro-USB, but marked and rated for 3A (60W).',
  },
  'usb-type-c': { docs: [typeC] },
  'usb-type-c-usb2': { docs: [typeC], note: 'Full-size Type-C without the SuperSpeed contacts.' },
  'usb-type-c-power-only': {
    docs: [typeC],
    note: 'Nine-contact sink-only captive-cable plug. The 14-contact power-only receptacle has D+ and D− shorted internally for charging detection; no USB data is routed. Defined in Type-C releases 2.0 and 2.4 respectively.',
  },

  // ─── Proprietary ───────────────────────────────────────────────────────────
  'mini-displayport': { docs: [vesa] },
  'displayport': { docs: [vesa] },
  'motherboard-usb-1-1-header': {
    docs: [intelFrontPanel],
    note: 'Pre-standard layout that varied by board. The Intel guide covers its 9-pin successor.',
  },
  'motherboard-usb-2-header': { docs: [intelFrontPanel] },
  'motherboard-usb-3-header': {
    docs: [official(
      'Intel USB 3.0 Internal Connector Spec',
      'https://www.intel.com/content/dam/www/public/us/en/documents/technical-specifications/usb3-internal-connector-cable-specification.pdf',
    )],
  },
  'motherboard-usb-type-e-header': {
    docs: [frontPanel],
    note: 'USB-IF reference design for one Type-C or one Standard-A port. Two lanes can support USB 3.2 Gen 2x2 with a suitable host.',
  },
  'motherboard-usb-type-e-key-b-header': {
    docs: [frontPanel],
    note: 'Same shell as Key-A with a different key. Carries two Standard-A ports.',
  },
  'powered-usb': {
    docs: [official('PoweredUSB Specification 0.8g', 'http://www.poweredusb.org/pdf/PoweredUSB_v08g.pdf')],
    note: 'The often-quoted 144W is the 6A connector peak at 24V, not the sustained supply.',
  },
  'tta-24-pin': {
    docs: [official('TTA standard record', 'https://committee.tta.or.kr/data/standard_view.jsp?pk_num=TTAK.KO-06.0028%2FR5'), reference('TTA standardization presentation', 'https://www.slideserve.com/hien/tta-activities-on-standardization-of-integrated-i'), pinout('CellularPhones-A-N/lg_common_24p')],
    note: 'Korean standard TTAS.KO-06.0028 (March 2001). Its current rating could not be confirmed.',
  },
  'palm-universal-connector': { docs: [wikipedia('Palm_Universal_Connector'), reference('Palm Universal 16-pin pinout', 'https://old.pinouts.ru/PortableDevices/palm_m125_pinout.shtml')], note: 'No public mechanical drawing located. Secondary pinouts show 16 contacts, USB, RS-232 and 5 V charging; USB speed is unconfirmed.' },
  'palm-multi-connector': { docs: [wikipedia('Palm_Multi-Connector')], note: 'No public mechanical drawing located. Secondary pinouts describe 18 positions including two shields, USB, 3.3 V serial, audio and 5 V charging; USB speed is unconfirmed.' },
  'xbox-controller-port': { docs: [reference('Hacking the Xbox, controller port pinout', 'https://consolemods.org/wiki/images/0/01/HackingTheXbox_Free.pdf#page=278'), wikipedia('Xbox_controller')], note: 'Five contacts: USB plus video sync. Mechanical drawing unavailable.' },
  'xbox-360-breakaway': {
    docs: [reference(
      'Parts Not Included: Xbox 360 USB data',
      'https://www.partsnotincluded.com/understanding-the-xbox-360-wired-controllers-usb-data/',
    )],
  },
  'nokia-pop-port': { docs: [official('Nokia 9300 service manual, system module', 'https://www.edn.com/wp-content/uploads/2008/09/nokia-9300-bb.pdf'), pinout('CellularPhones-A-N/nokia_pop'), wikipedia('Pop-Port')], note: '14-pin accessory connector. The 9300 uses USB 2.0 Full-Speed; other models use FBus.' },
  'apple-dock-30-pin': {
    docs: [
      official('Apple External Accessory docs', 'https://developer.apple.com/documentation/externalaccessory'),
      pinout('PortableDevices/ipod'),
    ],
    note: 'Apple does not publish the connector drawing or pinout.',
  },
  'apple-lightning': {
    docs: [official(
      'Apple Accessory Design Guidelines',
      'https://developer.apple.com/accessories/Accessory-Design-Guidelines.pdf',
    )],
  },
  'apple-smart-connector': {
    docs: [official('Apple iPad mechanical drawing', 'https://developer.apple.com/download/files/accessories/dimensional-drawings/ipad-pro-11-inch-4th-generation.pdf'), official('Apple: iPad keyboard support', 'https://support.apple.com/en-us/111814')],
    note: 'Three contacts. Apple publishes device-specific mechanical drawings; electrical specifications are undisclosed.',
  },
  'magsafe-1': { docs: [appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'magsafe-2': { docs: [appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'magsafe-3': { docs: [appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'nikon-uc-e6': {
    docs: [
      official('Nikon Coolpix 3100 manual', 'https://cdn-10.nikon-cdn.com/pdf/manuals/coolpix/CP3100man.pdf'),
      pinout('DigitalCameras/nikon_uc-e6'), manufacturer('Nedis UC-E6 cable datasheet', 'https://media.distrelec.com/Web/Downloads/_t/ds/Nedis-CCGP60810BK20_eng_tds.pdf'),
    ],
  },
  'olympus-12-pin': {
    docs: [
      official('Olympus E-PL1 manual', 'https://download.omsystem.com/pages/inst/epl1/manual_epl1_ENU.pdf'),
      pinout('DigitalCameras/olympus-c70z'),
    ],
    note: 'Olympus names the cable but publishes no electrical specification. The pinout is third-party.',
  },
  'sony-multi-port': {
    docs: [
      official('Sony Multi/Micro USB Terminal help', 'https://helpguide.sony.net/ilc/2110/v1/en/contents/TP1000660239.html'),
      reference('HardwareBook pinout', 'https://www.hardwarebook.info/Sony_Multi_Terminal'),
    ],
  },
  'motorola-emu': {
    docs: [pinout('ChargersAdapters/razrv3_charger')],
    note: 'Early EMU uses a standard five-contact Mini-B shell with accessory ID signaling. Later models used Micro-B. Charging and data speed depend on the device.',
  },
  'sony-ericsson-fast-port': {
    docs: [pinout('CellularPhones-A-N/sony_ericsson_dcu60'), wikipedia('FastPort')],
    note: 'USB speed could not be confirmed.',
  },
  'lg-18-pin': { docs: [pinout('CellularPhones-A-N/lg_kf310')], note: '18 contacts; secondary pinout identifies USB data and charging. No mechanical drawing or maximum USB speed confirmed.' },
  'samsung-18-pin': {
    docs: [pinout('CellularPhones-A-N/samsung_d500')],
    note: 'Pin functions differ between phone models.',
  },
  'samsung-20-pin': { docs: [pinout('CellularPhones-A-N/samsung_d800'), pinout('ChargersAdapters/samsung_20pin_charge')], note: '20 contacts; USB and charging are documented in secondary pinouts. Mechanical dimensions and maximum USB speed unconfirmed.' },
  'samsung-24-pin': {
    docs: [pinout('CellularPhones-A-N/lg_common_24p')],
    note: 'The link documents the shared TTA 24-pin layout, not a Samsung part.',
  },
  'samsung-galaxy-tab-30-pin': { docs: [pinout('PortableDevices/samsung_galaxy_tab')] },
  'samsung-11-pin-micro-usb': { docs: [pinout('HeadsetsHeadphones/samsung_microusb')] },
  'htc-extusb': {
    docs: [official('HTC Touch user manual', 'https://www.pagepluscellular.com/media/33434/HTC_Touch_English_Manual.pdf'), official('HTC Diamond service manual', 'https://manuals.plus/m/60d84c9af1d5b3dacd8497135beb1d40500c75ead71e9f8fe14e49cf9179f539.pdf'), reference('Pinouts.ru', 'https://old.pinouts.ru/CellularPhones-A-N/htc_extUSB_pinout.shtml')],
    note: '11 contacts; accepts Mini-B plugs. HTC Touch supports Full-Speed and Diamond supports High-Speed.',
  },
  'esatap': {
    docs: [
      official('SATA-IO eSATAp announcement (2008)', 'https://sata-io.org/system/files/member-downloads/eSATAp_PR_FINAL_001.pdf'),
      reference('HardwareBook pinout', 'https://www.hardwarebook.info/eSATAp'),
    ],
    note: 'SATA-IO announced it, but no finished standard could be found. The optional 12V contacts have no published rating.',
  },
  'surface-connect': {
    docs: [
      official('Microsoft Surface Dock 2 overview', 'https://learn.microsoft.com/en-us/surface/surface-dock2-overview'),
      wikipedia('Surface_Connect'),
    ],
    note: 'Microsoft publishes dock performance figures for Surface Dock 2; port mechanical specifications are unavailable.',
  },
  'pdmi': { docs: [wikipedia('PDMI')], note: 'Defined by ANSI/CEA-2017-A, which is not free to read.' },
  'supermhl': {
    docs: [official('superMHL White Paper', 'https://www.mhltech.org/docs/superMHL_WhitePaper.pdf'), official('MHL Consortium announcement', 'https://www.mhltech.org/PressReleaseDetail.aspx?id=5581')],
    note: '32-contact reversible connector with 40 W charging and up to six A/V lanes. Public mechanical dimensions unavailable.',
  },
  'gpmi-type-b': {
    docs: [manufacturer('HiSilicon GPMI interface overview', 'https://www.hisilicon.com/cn/techtalk/gpmi'), reference('AVIXA GPMI overview', 'https://www.avixa.org/explore/articles/gpmi-explained'), cnxGpmi, wikipedia('GPMI')],
    note: 'HiSilicon confirms 192 Gbps and 480 W; connector drawing and voltage/current allocation unavailable.',
  },
  'm12-usb': {
    docs: [manufacturer('Würth Elektronik M12 datasheet', 'https://www.farnell.com/datasheets/4021206.pdf')],
    note: 'M12 × 1 coupling thread; USB pinout and supported speed vary by manufacturer. The cited connector drawing describes the mechanical interface.',
  },
  'usb-pogo-magnetic': {
    docs: [manufacturer('Multicomp Pro datasheet', 'https://www.farnell.com/datasheets/3703266.pdf')],
    note: 'Not standardized. Dimensions and ratings are for one Multicomp Pro part.',
  },
};
