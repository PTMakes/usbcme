export interface Connector {
  readonly id: string;
  readonly name: string;
  readonly family: string;
  readonly sortOrder: number;
  readonly yearCreated: string; // "2004", "c. 2004" or "Varies"
}

/**
 * official     — published by the body or company that owns the connector
 * manufacturer — a parts maker's datasheet or application note
 * reference    — independent; used only when nothing better is public
 */
export type DocKind = 'official' | 'manufacturer' | 'reference';

export interface ConnectorDoc {
  readonly label: string;
  readonly url: string;
  readonly kind: DocKind;
}

export interface ConnectorDetails {
  /** Best source first. */
  readonly docs: readonly [ConnectorDoc, ...ConnectorDoc[]];
  readonly note?: string;
  /** Year the connector was withdrawn from its specification. */
  readonly deprecated?: string;
}

/** Mechanical dimensions in millimetres, with explicit source and measurement datum. */
export interface ConnectorDimension {
  readonly kind: 'plug' | 'receptacle';
  readonly widthMm?: number;
  readonly heightMm?: number;
  readonly depthMm?: number;
  readonly basis?: 'mating-face' | 'body' | 'contact-span' | 'thread';
  readonly status: 'documented' | 'approximate' | 'unavailable' | 'not-applicable';
  readonly source: string;
  readonly note?: string;
}

export interface ConnectorDrawing {
  readonly kind: 'plug' | 'receptacle' | 'pinout';
  readonly label: string;
  readonly path: string;
  readonly widthMm: number;
  readonly heightMm: number;
  readonly source: string;
  readonly sourceUrl: string;
  readonly fidelity: 'drawing' | 'partial' | 'estimated';
  readonly caveat?: string;
}

export interface SpecCitation {
  readonly label: string;
  readonly url: string;
  readonly note?: string;
}

export interface DataProtocol {
  readonly citation?: SpecCitation;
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
  readonly citation?: SpecCitation;
  readonly year: string;
  readonly protocol: string;
  readonly family: string;
  readonly sortOrder: number;
  readonly vendor: string;
  readonly voltages: string;
  readonly maxAmperage: string;
  /** Set when the limit is not max voltage × max current, or V/A are not published. */
  readonly maxWatts?: number | null;
  readonly compatibleConnectors: Connector[];
}

export interface AlternativeMode {
  readonly citation?: SpecCitation;
  readonly name: string;
  readonly organization: string;
  readonly year: string;
  readonly maxSpeed: string;
  readonly differencesFromStandard: string;
}
