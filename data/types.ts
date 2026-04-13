export interface Connector {
  readonly id: string;
  readonly name: string;
  readonly yearCreated: string;
  readonly imagePath?: string;
  readonly imageAuthor?: string;
  readonly imageLicense?: string;
  readonly imageSource?: string;
  readonly color: string; // CSS hex, e.g. "#00D4FF"
}

export interface DataProtocol {
  readonly year: string;
  readonly marketingIcon: string;
  readonly marketingIconAuthor: string;
  readonly marketingIconLicense: string;
  readonly marketingIconSource: string;
  readonly marketingName: string;
  readonly protocol: string; // may contain "\n" — render with whitespace-pre-line
  readonly organization: string;
  readonly compatibleConnectors: Connector[];
  readonly maxDataSpeed: string;
}

// Unified type for both standard and proprietary power protocols
export interface PowerProtocol {
  readonly year: string;
  readonly protocol: string;
  readonly vendor: string;
  readonly voltages: string;
  readonly maxAmperage: string;
  readonly compatibleConnectors: Connector[];
  readonly color: string; // CSS hex
}

export interface AlternativeMode {
  readonly name: string;
  readonly organization: string;
  readonly year: string;
  readonly maxSpeed: string;
  readonly differencesFromStandard: string;
}
