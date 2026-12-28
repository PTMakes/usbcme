/**
 * All geometry is in millimetres, looking straight into the mating face, with
 * +x to the right and +y down. A plug and the receptacle it mates with share
 * an origin, so mirroring the plug in x (plus `mateOffsetY`) lands it in the
 * receptacle. tests/connector-art.test.ts relies on this to check the fit.
 */

/** [x, y, corner radius]. A missing radius is a sharp corner. */
export type Vertex = readonly [x: number, y: number, r?: number];
export type Polygon = readonly Vertex[];

export interface Contact {
  readonly pin: string;
  readonly x: number; // centre
  readonly y: number; // centre
  readonly w: number;
  readonly h: number;
  readonly round?: boolean;
}

/**
 * drawing — outline, tongue and contact pitch come from a dimensioned drawing.
 * partial — some documented dimensions; the rest is illustrative (see `caveat`).
 * estimated — schematic mating geometry based on incomplete documentation.
 */
export type Fidelity = 'drawing' | 'partial' | 'estimated';

export interface ConnectorView {
  /** Button / heading text, e.g. "Plug", "Receptacle", "Header". */
  readonly label: string;
  /** Document and figure the dimensions were read from. */
  readonly source: string;
  readonly fidelity: Fidelity;
  readonly caveat?: string;
  /** Plug: outside of the shell. Receptacle: inside edge of the opening. */
  readonly outline: Polygon;
  /** Shell thickness: drawn inside a plug's outline, outside a receptacle's. 0 = no shell. */
  readonly wall: number;
  /** What fills the outline before cavities and solids are drawn. */
  readonly base: 'cavity' | 'insulator';
  /** Holes the other half enters. */
  readonly cavities?: readonly Polygon[];
  /** Tongues and blocks that enter the other half. */
  readonly solids?: readonly Polygon[];
  /** Features with no mating role, such as magnets. */
  readonly metal?: readonly Polygon[];
  readonly contacts: readonly Contact[];
  /** Insulator colour. */
  readonly insulator: string;
}

export interface ConnectorArt {
  /** Surface contacts and cable sockets over exposed headers mate without shell insertion. */
  readonly mating?: 'surface' | 'header';
  readonly plug?: ConnectorView;
  readonly receptacle?: ConnectorView;
  /** Plug shift in y when mated, where the drawings use different datums. */
  readonly mateOffsetY?: number;
}
