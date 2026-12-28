import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('.') && context.parentURL) {
      const local = new URL(specifier, context.parentURL);
      if (existsSync(new URL(local.href + '.ts'))) return next(local.href + '.ts', context);
    }
    return next(specifier, context);
  },
});
const { connectorDetails } = await import('../data/connectorDetails.ts');
const { connectorDrawings, connectorDimensions } = await import('../data/connectorDrawings.generated.ts');
const { dataProtocols, proprietaryDataProtocols } = await import('../data/dataProtocols.ts');
const { powerProtocols, proprietaryPowerProtocols } = await import('../data/powerProtocols.ts');
const { alternativeModes } = await import('../data/alternativeModes.ts');
const urls = new Set([
  ...Object.values(connectorDetails).flatMap(detail => detail.docs.map(doc => doc.url)),
  ...Object.values(connectorDrawings).flatMap(drawings => drawings.map(drawing => drawing.sourceUrl)),
  ...Object.values(connectorDimensions).flatMap(dimensions => dimensions.map(dimension => dimension.source)),
  ...[...dataProtocols, ...proprietaryDataProtocols, ...powerProtocols, ...proprietaryPowerProtocols, ...alternativeModes].map(spec => spec.citation?.url),
].filter(url => url?.startsWith('https://')));
console.log(JSON.stringify([...urls].sort()));
