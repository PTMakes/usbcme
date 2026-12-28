import type { ConnectorDetails, ConnectorDoc, DocKind } from './types';

const doc = (kind: DocKind) => (label: string, url: string): ConnectorDoc => ({ kind, label, url });
const official = doc('official');
const manufacturer = doc('manufacturer');
const reference = doc('reference');

const wikipedia = (page: string) => reference('Wikipedia', `https://en.wikipedia.org/wiki/${page}`);
const pinout = (page: string) => reference('Pinout Guide', `https://pinoutguide.com/${page}_pinout.shtml`);

// PDF fragments use the one-based file page, which can differ from the
// printed page in a specification. The original specification is sometimes
// hosted by a third party when the publisher distributes it in an archive.
const pdf = (label: string, url: string, page: number, kind: DocKind = 'official') =>
  doc(kind)(label, `${url}#page=${page}`);

const usb20 = (label: string, page: number) =>
  pdf(`USB 2.0 — ${label}`, 'https://www.alsa-project.org/files/pub/datasheets/usb/usb_20.pdf', page);
const miniB = (label: string, page: number) =>
  pdf(`Mini-B ECN — ${label}`, 'https://0x04.net/~mwk/doc/usb/usb_20/ecn1-usb20-miniB-revd.pdf', page);
const otg = (label: string, page: number) =>
  pdf(`USB OTG 1.0a — ${label}`, 'https://www.rockbox.org/realwiki/pub/Main/DataSheets/OTG1_0a.pdf', page);
const microUsb = (label: string, page: number) =>
  pdf(`Micro-USB 1.01 — ${label}`, 'https://iq.direct/datasheets/Micro-USB_1_01.pdf', page);
const usb31Legacy = (label: string, page: number) =>
  pdf(`USB 3.1 compliance — ${label}`, 'https://www.usb.org/sites/default/files/CabConn_Legacy_3_1_Compliance_Rev_1_1.pdf', page);
const typeC = (label: string, page: number) =>
  pdf(`USB Type-C 2.4 — ${label}`, 'https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/196/USB-Type_2D00_C-Spec-R2.4-_2D00_-October-2024.pdf', page);
const usbPd = (label: string, page: number) =>
  pdf(`USB PD 2.0 — ${label}`, 'https://doc.xdevs.com/doc/Standards/USB%203.1/usb_31_030215/USB%20Power%20Delivery/USB_PD_R2_0%20V1.0%20-%2020140807.pdf', page);
const frontPanel = (label: string, page: number) =>
  pdf(`USB front-panel — ${label}`, 'https://www.usb.org/sites/default/files/USB3p1_Front_Panel_CabCon_Implment_Doc_Rev1p1.pdf', page);
const intelFrontPanel = pdf(
  'Intel Front Panel I/O — USB header',
  'https://cdrdv2-public.intel.com/600569/600569-fpio-dg-rev1p1.pdf', 20,
);
const appleMagSafe = official('Apple: Identify your MagSafe adapter', 'https://support.apple.com/en-us/109509');
/** Documentation and notes for each connector, keyed by connector id. */
export const connectorDetails: Readonly<Record<string, ConnectorDetails>> = {
  // ─── Standard ──────────────────────────────────────────────────────────────
  'usb-type-a-1': { docs: [usb20('Standard-A receptacle', 123), usb20('Standard-A plug', 127)], note: 'Mechanically the same as USB 2.0 Type-A.' },
  'usb-type-b-1': { docs: [usb20('Standard-B receptacle', 124), usb20('Standard-B plug', 128)], note: 'Mechanically the same as USB 2.0 Type-B.' },
  'usb-type-a-2': { docs: [usb20('Standard-A receptacle', 123), usb20('Standard-A plug', 127)] },
  'usb-type-b-2': { docs: [usb20('Standard-B receptacle', 124), usb20('Standard-B plug', 128)] },
  'usb-mini-b-2': { docs: [miniB('receptacle', 19), miniB('plug', 25)] },
  'usb-mini-a-2': { docs: [otg('Mini-A receptacle', 29), otg('Mini-A plug', 27)], deprecated: '2007' },
  'usb-mini-ab-2': { docs: [otg('Mini-AB receptacle', 30)], deprecated: '2007', note: 'Receptacle only. Accepts Mini-A and Mini-B plugs.' },
  'usb-micro-a-2': { docs: [microUsb('Micro-A plug', 19)], note: 'Plug only. Fits a Micro-AB receptacle.' },
  'usb-micro-ab-2': { docs: [microUsb('Micro-AB receptacle', 22)], note: 'Receptacle only. Accepts Micro-A and Micro-B plugs.' },
  'usb-micro-b-2': { docs: [microUsb('Micro-B receptacle', 23), microUsb('Micro-B plug', 20)] },
  'usb-type-a-3': { docs: [usb31Legacy('Standard-A receptacle', 33), usb31Legacy('Standard-A plug', 32)] },
  'usb-type-b-3': { docs: [usb31Legacy('Standard-B receptacle', 36), usb31Legacy('Standard-B plug', 35)] },
  'usb-micro-a-3': { docs: [usb31Legacy('Micro-A plug', 42)], note: 'Plug only. Fits a USB 3 Micro-AB receptacle.' },
  'usb-micro-ab-3': { docs: [usb31Legacy('Micro-AB receptacle', 40)], note: 'Receptacle only. Accepts Micro-A and Micro-B plugs.' },
  'usb-micro-b-3': { docs: [usb31Legacy('Micro-B receptacle', 39), usb31Legacy('Micro-B plug', 41)] },
  'usb-pd-standard-a': { docs: [usbPd('PD Standard-A receptacle', 72), usbPd('PD Standard-A plug', 71)], note: 'Rated 5A (100W). Defined by USB PD 1.0.' },
  'usb-pd-standard-b': { docs: [usbPd('PD Standard-B receptacle', 79), usbPd('PD Standard-B plug', 78)], note: 'Rated 5A (100W). Defined by USB PD 1.0.' },
  'usb-pd-micro': {
    docs: [usbPd('PD Micro connectors', 57), microUsb('Micro-B receptacle', 23), microUsb('Micro-B plug', 20)],
    note: 'Mechanically identical to standard Micro-USB, but marked and rated for 3A (60W).',
  },
  'usb-type-c': { docs: [typeC('receptacle', 48), typeC('plug', 53)] },
  'usb-type-c-usb2': { docs: [typeC('USB 2.0 contact requirements', 47), typeC('receptacle dimensions', 48), typeC('plug dimensions', 53)], note: 'Full-size Type-C without the SuperSpeed contacts.' },
  'usb-type-c-power-only': {
    docs: [typeC('power-only receptacle', 48), typeC('power-only plug', 47)],
    note: 'Nine-contact sink-only captive-cable plug. The 14-contact power-only receptacle has D+ and D− shorted internally for charging detection; no USB data is routed. Defined in Type-C releases 2.0 and 2.4 respectively.',
  },

  // ─── Proprietary ───────────────────────────────────────────────────────────
  'mini-displayport': { docs: [pdf('Mini DisplayPort 1.0 — receptacle', 'https://glenwing.github.io/docs/mDP-1.0.pdf', 29), pdf('Mini DisplayPort 1.0 — plug', 'https://glenwing.github.io/docs/mDP-1.0.pdf', 27)] },
  'displayport': { docs: [pdf('DisplayPort 1.2 — receptacle', 'https://glenwing.github.io/docs/DP-1.2.pdf', 407), pdf('DisplayPort 1.2 — plug', 'https://glenwing.github.io/docs/DP-1.2.pdf', 408)] },
  'motherboard-usb-1-1-header': {
    docs: [intelFrontPanel],
    note: 'Pre-standard layout that varied by board. The Intel guide covers its 9-pin successor.',
  },
  'motherboard-usb-2-header': { docs: [intelFrontPanel] },
  'motherboard-usb-3-header': {
    docs: [pdf('Intel USB 3.0 — header interface', 'https://www.intel.com/content/dam/doc/technical-specification/usb3-internal-connector-cable-specification.pdf', 17), pdf('Intel USB 3.0 — cable plug', 'https://www.intel.com/content/dam/doc/technical-specification/usb3-internal-connector-cable-specification.pdf', 19)],
  },
  'motherboard-usb-type-e-header': {
    docs: [frontPanel('Key-A header', 6), frontPanel('Key-A plug', 10)],
    note: 'USB-IF reference design for one Type-C or one Standard-A receptacle. Two lanes can support USB 3.2 Gen 2x2 with a suitable host.',
  },
  'motherboard-usb-type-e-key-b-header': {
    docs: [frontPanel('Key-B header', 8), frontPanel('Key-B plug', 11)],
    note: 'Same shell as Key-A with a different key. Carries two Standard-A receptacles.',
  },
  'powered-usb': {
    docs: [pdf('PoweredUSB 0.8g — receptacle', 'https://www.poweredusb.org/pdf/PoweredUSB_v08g.pdf', 13), pdf('PoweredUSB 0.8g — plug', 'https://www.poweredusb.org/pdf/PoweredUSB_v08g.pdf', 15)],
    note: 'The often-quoted 144W is the 6A connector peak at 24V, not the sustained supply.',
  },
  'tta-24-pin': {
    docs: [pdf('TTA 24-pin specification — signal assignments', 'https://www.tta.or.kr/data/androReport/ttaJnal/JTGHBY_2003_s87_23.pdf', 4), official('TTA standard record', 'https://committee.tta.or.kr/data/standard_view.jsp?pk_num=TTAK.KO-06.0028%2FR5'), reference('TTA standardization presentation', 'https://www.slideserve.com/hien/tta-activities-on-standardization-of-integrated-i'), pinout('CellularPhones-A-N/lg_common_24p')],
    note: 'Korean standard TTAS.KO-06.0028 (March 2001). Its current rating could not be confirmed.',
  },
  'palm-universal-connector': { docs: [pdf('Palm Universal connector signals', 'https://www.interworldna.com/images/pico/pdfs/PALM_16-pin_signals.pdf', 3)], note: 'Public pinout documentation identifies 16 contacts, USB, RS-232 and 5 V charging; USB speed is unconfirmed.' },
  'palm-multi-connector': { docs: [pdf('Palm OS Developer Guide — Multi-Connector pinout', 'https://apitechwriter.com/Samples/Palm/PalmOS_Developer_Guide.pdf', 266)], note: 'The developer guide describes 18 positions including two shields, USB, 3.3 V serial, audio and 5 V charging; USB speed is unconfirmed.' },
  'xbox-controller-port': { docs: [reference('Hacking the Xbox, controller receptacle pinout', 'https://consolemods.org/wiki/images/0/01/HackingTheXbox_Free.pdf#page=278')], note: 'Five contacts: USB plus video sync. Mechanical drawing unavailable.' },
  'xbox-360-breakaway': {
    docs: [pdf('Xbox 360 wired controller manual', 'https://download.microsoft.com/download/2/8/c/28cdbb94-1c41-4131-8e03-1b91765d382e/emeacontrollerwiredenfres.pdf', 1), reference(
      'Parts Not Included: Xbox 360 USB data',
      'https://www.partsnotincluded.com/understanding-the-xbox-360-wired-controllers-usb-data/',
    )],
  },
  'nokia-pop-port': { docs: [official('Nokia 9300 service manual, system module', 'https://www.edn.com/wp-content/uploads/2008/09/nokia-9300-bb.pdf#page=24'), pinout('CellularPhones-A-N/nokia_pop')], note: '14-pin accessory connector. The 9300 uses USB 2.0 Full-Speed; other models use FBus.' },
  'apple-dock-30-pin': {
    docs: [
      pdf('Apple iPhone 4/4s — charging connector', 'https://images.apple.com/au/recycling/recycler-guides/pdf/products/iphone/iPhone_4_4s_Recycler_Guide_English.pdf', 9),
      pdf('Apple 30-pin cable datasheet', 'https://media.distrelec.com/Web/Downloads/_t/ds/Valueline-VLMP39100B1-00_eng_tds.pdf', 1, 'manufacturer'),
      pdf('ELABGUY 30-pin receptacle drawing', 'https://elabguy.com/drawing/APPLE-30F-V1A%20Drawing%20Rev1.0.pdf', 1, 'manufacturer'),
      pdf('ELABGUY 30-pin plug drawing', 'https://elabguy.com/drawing/APPLE-30M-V1AV%20Drawing%20Rev1.0.pdf', 1, 'manufacturer'),
      pinout('PortableDevices/ipod'),
    ],
    note: 'Apple does not publish the connector drawing or pinout.',
  },
  'apple-lightning': {
    docs: [official(
      'Apple Accessory Design Guidelines',
      'https://developer-mdn.apple.com/accessories/Accessory-Design-Guidelines.pdf#page=33',
    )],
  },
  'apple-smart-connector': {
    docs: [official('Apple iPad mechanical drawing', 'https://developer.apple.com/download/files/accessories/dimensional-drawings/ipad-pro-11-inch-4th-generation.pdf#page=3')],
    note: 'Three contacts. Apple publishes device-specific mechanical drawings; electrical specifications are undisclosed.',
  },
  'magsafe-1': { docs: [pdf('Apple MagSafe Power Adapter guide', 'https://cdsassets.apple.com/live/6GJYWVAV/user/ma1985_apple-magsafe-power-adapter-ug.pdf', 1), appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'magsafe-2': { docs: [pdf('Apple MagSafe 2 Power Adapter guide', 'https://cdsassets.apple.com/live/6GJYWVAV/user/locale/pl-pl/ma1986_apple-magsafe-2-power-adapter-ug.pdf', 1), appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'magsafe-3': { docs: [pdf('Apple MacBook Pro 2021 — MagSafe 3', 'https://cdsassets.apple.com/live/6GJYWVAV/start/ma2038_macbook-pro-16inch-2021-qsg.pdf', 2), appleMagSafe], note: 'Apple publishes the wattage; voltage and current are not officially confirmed.' },
  'nikon-uc-e6': {
    docs: [
      official('Nikon Coolpix 3100 manual', 'https://cdn-10.nikon-cdn.com/pdf/manuals/coolpix/CP3100man.pdf#page=56'),
      manufacturer('Nedis UC-E6 cable datasheet', 'https://media.distrelec.com/Web/Downloads/_t/ds/Nedis-CCGP60810BK20_eng_tds.pdf#page=1'), pinout('DigitalCameras/nikon_uc-e6'),
    ],
  },
  'olympus-12-pin': {
    docs: [
      official('Olympus E-PL1 manual', 'https://download.omsystem.com/pages/inst/epl1/manual_epl1_ENU.pdf#page=2'),
      pinout('DigitalCameras/olympus-c70z'),
    ],
    note: 'Olympus names the cable but publishes no electrical specification. The pinout is third-party.',
  },
  'sony-multi-port': {
    docs: [
      official('Sony Multi/Micro USB Terminal help', 'https://helpguide.sony.net/ilc/2110/v1/en/print.pdf#page=46'),
      reference('HardwareBook pinout', 'https://www.hardwarebook.info/Sony_Multi_Terminal'),
    ],
  },
  'motorola-emu': {
    docs: [pdf('Motorola RAZR V3 developer reference', 'https://firmware.center/firmware/Motorola/RAZR%20V3%20%28Razor%29/Product%20Info/Motorola%20RAZR%20V3%20Developer%20Reference%20Sheet.pdf', 1), miniB('receptacle', 19), miniB('plug', 25), pinout('ChargersAdapters/razrv3_charger')],
    note: 'Early EMU uses a standard five-contact Mini-B shell with accessory ID signaling. Later models used Micro-B. Charging and data speed depend on the device.',
  },
  'sony-ericsson-fast-port': {
    docs: [pdf('Sony Ericsson K750 white paper — Fast Port', 'https://altehandys.de/downloads/wp-se-k750.pdf', 6), pinout('CellularPhones-A-N/sony_ericsson_dcu60')],
    note: 'USB speed could not be confirmed.',
  },
  'lg-18-pin': { docs: [pdf('LG KP502/KP550 service manual — 18-pin MMI', 'https://d1.amobbs.com/bbs_upload782111/files_49/ourdev_708386RPLYIR.pdf', 54), pinout('CellularPhones-A-N/lg_kf310')], note: '18 contacts; secondary pinout identifies USB data and charging. No mechanical drawing or maximum USB speed confirmed.' },
  'samsung-18-pin': {
    docs: [pdf('Samsung D500 service manual — USB interface', 'https://altehandys.de/downloads/ser-man-sam-d500.pdf', 27), pinout('CellularPhones-A-N/samsung_d500')],
    note: 'Pin functions differ between phone models.',
  },
  'samsung-20-pin': { docs: [pdf('Samsung B2100 service manual — interface schematic', 'https://www.mobilgyujtemeny.hu/letolt/Service%20manual/Samsung/samsung_gt_b2100_servicemanual_en.pdf', 45), pinout('CellularPhones-A-N/samsung_d800'), pinout('ChargersAdapters/samsung_20pin_charge')], note: '20 contacts; USB and charging are documented in secondary pinouts. Mechanical dimensions and maximum USB speed unconfirmed.' },
  'samsung-24-pin': {
    docs: [pdf('TTA 24-pin specification — signal assignments', 'https://www.tta.or.kr/data/androReport/ttaJnal/JTGHBY_2003_s87_23.pdf', 4), pinout('CellularPhones-A-N/lg_common_24p')],
    note: 'These documents describe the shared TTA 24-pin layout; Samsung-specific mechanical specifications are unavailable.',
  },
  'samsung-galaxy-tab-30-pin': { docs: [pdf('Galaxy Tab P1000 user manual — connector', 'https://files.customersaas.com/files/Manual/Samsung_P1000_Galaxy_Tab_User_manual.pdf', 13), pinout('PortableDevices/samsung_galaxy_tab')] },
  'samsung-11-pin-micro-usb': { docs: [pdf('StarTech Samsung 11-pin MHL adapter datasheet', 'https://cdn-docs.av-iq.com/dataSheet/MHD2HDF11_Datasheet.pdf', 1, 'manufacturer'), pinout('HeadsetsHeadphones/samsung_microusb')] },
  'htc-extusb': {
    docs: [official('HTC Touch user manual', 'https://www.pagepluscellular.com/media/33434/HTC_Touch_English_Manual.pdf#page=197'), official('HTC Diamond service manual', 'https://manuals.plus/m/60d84c9af1d5b3dacd8497135beb1d40500c75ead71e9f8fe14e49cf9179f539.pdf#page=8'), reference('Pinouts.ru', 'https://old.pinouts.ru/CellularPhones-A-N/htc_extUSB_pinout.shtml')],
    note: '11 contacts; accepts Mini-B plugs. HTC Touch supports Full-Speed and Diamond supports High-Speed.',
  },
  'esatap': {
    docs: [
      pdf('Delock eSATAp receptacle datasheet', 'https://asset.conrad.com/media10/add/160267/c1/-/gl/000717364DS01/datasheet-717364-socket-horizontal-mount-65283-65283-delock-content-1-pcs.pdf', 2, 'manufacturer'),
      reference('HardwareBook pinout', 'https://www.hardwarebook.info/eSATAp'),
    ],
    note: 'SATA-IO announced it, but no finished standard could be found. The optional 12V contacts have no published rating.',
  },
  'surface-connect': {
    docs: [
      pdf('Microsoft Surface Dock 2 product FAQ — specifications', 'https://products.b-cdn.net/Brochures/surface-dock-2-product-faq.pdf', 9),
      official('Microsoft Surface Dock 2 overview', 'https://learn.microsoft.com/en-us/surface/surface-dock2-overview'),
      reference('Surface Pro 3 dock connector teardown', 'https://dancharblog.wordpress.com/2015/06/16/surface-pro-3-landscape-docking-station-teardown-part-2/'),
    ],
    note: 'Microsoft publishes dock performance figures for Surface Dock 2; receptacle mechanical specifications are unavailable.',
  },
  'pdmi': { docs: [pdf('ANSI/CEA-2017-A — standard preview', 'https://webstore.ansi.org/preview-pages/CEA/preview_ANSI%2BCEA%2B2017-A%2BFinal%2B2011.pdf', 6), reference('PDMI pinout reference', 'https://pinoutguide.com/Video/30_pin_PDMI_pinout.shtml'), wikipedia('PDMI')], note: 'The full ANSI/CEA-2017-A mechanical specification requires purchase; the public PDF is a preview.' },
  'supermhl': {
    docs: [official('superMHL White Paper', 'https://www.mhltech.org/docs/superMHL_WhitePaper.pdf#page=7')],
    note: '32-contact reversible connector with 40 W charging and up to six A/V lanes. Public mechanical dimensions unavailable.',
  },
  'gpmi-type-b': {
    docs: [pdf('GPMI interface technical evaluation — Type-B', 'https://www.theseus.fi/bitstreams/22a0be09-638b-4904-8d0a-d07f738d2400/download', 25, 'reference'), manufacturer('HiSilicon GPMI interface overview', 'https://www.hisilicon.com/cn/techtalk/gpmi')],
    note: 'HiSilicon confirms 192 Gbps and 480 W; connector drawing and voltage/current allocation unavailable.',
  },
  'm12-usb': {
    docs: [manufacturer('Würth Elektronik M12 USB application note', 'https://www.farnell.com/datasheets/4021206.pdf#page=3'), pdf('M12 receptacle mechanical drawing', 'https://www.we-online.com/components/products/datasheet/643362100405.pdf', 1, 'manufacturer'), pdf('M12 plug mechanical drawing', 'https://www.we-online.com/components/products/datasheet/643612120305.pdf', 1, 'manufacturer')],
    note: 'M12 × 1 coupling thread; USB pinout and supported speed vary by manufacturer. The cited connector drawing describes the mechanical interface.',
  },
  'usb-pogo-magnetic': {
    docs: [pdf('Multicomp Pro receptacle drawing', 'https://www.farnell.com/datasheets/3703266.pdf', 2, 'manufacturer'), pdf('Multicomp Pro plug drawing', 'https://www.farnell.com/datasheets/3703266.pdf', 1, 'manufacturer')],
    note: 'Not standardized. Dimensions and ratings are for one Multicomp Pro part.',
  },
};
