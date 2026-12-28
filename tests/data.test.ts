import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import nodeModule from 'node:module';
import { test } from 'node:test';
import type { Connector } from '../data/types.ts';

// The app's modules import each other without extensions and through "@/",
// which Next resolves but plain Node does not.
const root = new URL('../', import.meta.url);

type Resolve = (specifier: string, context: { parentURL?: string }) => unknown;
// Missing from the @types/node version this project uses.
const { registerHooks } = nodeModule as unknown as {
  registerHooks(hooks: { resolve(...args: [...Parameters<Resolve>, Resolve]): unknown }): void;
};
registerHooks({
  resolve(specifier, context, next) {
    const local = specifier.startsWith('@/')
      ? new URL(specifier.slice(2), root)
      : specifier.startsWith('.') && context.parentURL
        ? new URL(specifier, context.parentURL)
        : undefined;
    if (local && existsSync(new URL(`${local.href}.ts`))) return next(`${local.href}.ts`, context);
    return next(specifier, context);
  },
});

const { connectors, proprietaryConnectors } = await import('../data/connectors.ts');
const { connectorDetails } = await import('../data/connectorDetails.ts');
const { connectorDimensions, connectorDrawings } = await import('../data/connectorDrawings.generated.ts');
const lookups = await import('../lib/lookups.ts');
const { describePower, protocolWatts } = await import('../lib/power.ts');
const { compareYears } = await import('../lib/sort.ts');

const all: Connector[] = [...connectors, ...proprietaryConnectors];
const byId = (id: string) => {
  const found = all.find((c) => c.id === id);
  assert.ok(found, `no connector ${id}`);
  return found;
};

/** What the connector table shows for a standard connector. */
const speed = (id: string) => lookups.maxDataSpecFor(byId(id))?.maxDataSpeed;
const power = (id: string) => {
  const best = lookups.maxPdSpecFor(byId(id));
  return best && protocolWatts(best);
};

test('connector ids are unique', () => {
  assert.equal(new Set(all.map((c) => c.id)).size, all.length);
});

test('every connector has documentation, and nothing else does', () => {
  assert.deepEqual(Object.keys(connectorDetails).sort(), all.map((c) => c.id).sort());
  for (const { docs } of Object.values(connectorDetails)) {
    assert.match(docs[0].url, /#page=[1-9]\d*$/, docs[0].label);
    for (const d of docs) {
      assert.match(d.url, /^https?:\/\/\S+$/);
      if (/\.pdf(?:#|\?|$)/i.test(d.url)) assert.match(d.url, /#page=[1-9]\d*$/, d.label);
    }
  }
});

test('all connectors have explicit plug and receptacle dimension records', () => {
  assert.deepEqual(Object.keys(connectorDimensions).sort(), all.map((c) => c.id).sort());
  for (const [id, entries] of Object.entries(connectorDimensions)) {
    assert.deepEqual(entries.map((entry) => entry.kind).sort(), ['plug', 'receptacle'], id);
    for (const entry of entries) {
      assert.ok(entry.source, id);
      if (entry.status === 'documented' || entry.status === 'approximate') {
        assert.ok(entry.widthMm && entry.widthMm > 0, id);
        assert.ok(entry.heightMm && entry.heightMm > 0, id);
        assert.ok(entry.basis, id);
      } else {
        assert.equal(entry.widthMm, undefined, id);
        assert.equal(entry.heightMm, undefined, id);
        assert.ok(entry.note, id);
      }
    }
  }
});

test('every applicable connector side has a generated drawing', () => {
  for (const c of all) {
    const sides = connectorDimensions[c.id].filter((d) => d.status !== 'not-applicable');
    const drawings = connectorDrawings[c.id];
    assert.deepEqual(drawings.map((d) => d.kind), sides.map((d) => d.kind), c.id);
    for (const d of drawings) {
      assert.ok(existsSync(new URL(`public${d.path}`, root)), d.path);
      assert.match(d.sourceUrl, /^https?:\/\/\S+$/, d.path);
      if (d.fidelity === 'estimated') assert.ok(d.caveat, d.path);
    }
  }
});


test('drawing links point directly to their mating-side sources', () => {
  const drawings = connectorDrawings['usb-type-a-2'];
  assert.equal(drawings[0].sourceUrl, connectorDetails['usb-type-a-2'].docs[0].url);
  assert.equal(drawings[1].sourceUrl, connectorDetails['usb-type-a-2'].docs[1].url);
  assert.match(connectorDrawings['usb-pd-micro'][1].sourceUrl, /Micro-USB_1_01\.pdf#page=20$/);
  assert.match(connectorDrawings['motorola-emu'][1].sourceUrl, /ecn1-usb20-miniB-revd\.pdf#page=25$/);
});

test('generated drawings are up to date', () => {
  execFileSync(process.execPath, ['--no-warnings', 'scripts/generate-connector-art.ts', '--check'], { cwd: root });
});

test('legacy connectors do not inherit Type-C limits', () => {
  for (const id of ['usb-type-a-2', 'usb-type-b-2', 'usb-mini-b-2', 'usb-micro-b-2', 'usb-type-a-3', 'usb-type-b-3', 'usb-micro-b-3']) {
    assert.equal(power(id), 7.5, id);
  }
  for (const id of ['usb-type-a-3', 'usb-type-b-3', 'usb-micro-b-3']) assert.match(speed(id) ?? '', /^10 Gbps/, id);
});

test('Type-C and USB PD connectors reach their own limits', () => {
  for (const id of ['usb-type-c', 'usb-type-c-usb2', 'usb-type-c-power-only']) assert.equal(power(id), 240, id);
  assert.equal(power('usb-pd-standard-a'), 100);
  assert.equal(power('usb-pd-micro'), 60);
  assert.match(speed('usb-type-c-usb2') ?? '', /^480 Mbps/);
  assert.equal(speed('usb-type-c-power-only'), undefined);
});

test('published wattage wins over volts × amps', () => {
  const p = { year: '', protocol: '', vendor: '', compatibleConnectors: [], color: '' };
  assert.equal(describePower({ ...p, voltages: '5V, 20V', maxAmperage: '5A' }), '20V × 5A = 100W');
  assert.equal(describePower({ ...p, voltages: 'Not published', maxAmperage: 'Not published', maxWatts: 120 }), '120W');
  assert.equal(describePower({ ...p, voltages: '21V', maxAmperage: '5A', maxWatts: 100 }), '100W');
  assert.equal(describePower({ ...p, voltages: '5V', maxAmperage: 'Not published', maxWatts: null }), 'Unpublished');
});

test('years sort by number, with undated entries last', () => {
  assert.deepEqual(['Varies', '2012', 'c. 2004', '1996'].sort(compareYears), ['1996', 'c. 2004', '2012', 'Varies']);
});

test('no page links to the documentation zip', () => {
  const sources = ['app', 'components', 'data', 'lib'].flatMap((dir) =>
    readdirSync(new URL(`${dir}/`, root), { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && /\.tsx?$/.test(f.name))
      .map((f) => `${f.parentPath}/${f.name}`));
  assert.ok(sources.length > 10);
  for (const f of sources) assert.doesNotMatch(readFileSync(f, 'utf8'), /usb-resources|\.zip/, f);
});
