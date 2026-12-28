# USB-C ME

https://usbcme.com

A fast, scannable reference for USB standards — connectors, data protocols, and power delivery specs, and shop for USB-C Adapters — built with Next.js.

## Sources

Every connector links to its documentation in the table: official specifications where they are public,
otherwise a manufacturer datasheet or an independent reference. The links live in `data/connectorDetails.ts`.

Other images are self created and from Wikipedia:  
https://en.wikipedia.org/wiki/USB

## Connector drawings

Plug and receptacle drawings are generated from published dimensions, in millimetres:

- `lib/connector-art/` holds the geometry and the SVG renderer
- `npm run generate-art` writes the SVGs and `data/connectorDrawings.generated.ts`
- `npm test` checks that plugs fit their receptacles, that the pins line up, and that the drawings are up to date

Running the scripts needs a Node.js version that can run TypeScript files directly (22.18 or later).

The generated TypeScript manifest also exports `connectorDimensions`, covering all
catalog entries and both mating sides. Supplemental measurements live in
`data/connectorDimensions.ts`. Dimensions distinguish the mating face, connector
body, contact span and coupling thread. Approximate values are identified and
unavailable or inapplicable measurements have an explicit status. Connectors
without sufficient mechanical evidence may have dimension records without SVGs.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- **Lucide React** (icons)
