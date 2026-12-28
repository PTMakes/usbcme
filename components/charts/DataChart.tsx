'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { dataProtocols, proprietaryDataProtocols } from '@/data/dataProtocols';
import { alternativeModes } from '@/data/alternativeModes';
import {
  protocolDiagramForAltMode,
  protocolDiagramForData,
  type ProtocolDiagram,
} from '@/data/protocolDiagrams';
import type { DataProtocol, AlternativeMode, SpecCitation } from '@/data/types';
import { parseSpeedGbps } from '@/lib/parsers';
import { protocolDiagramDataUri } from '@/lib/protocol-diagrams/renderSvg';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow, { YEAR_COL_WIDTH } from '@/components/primitives/HeaderRow';
import MiniBar from '@/components/primitives/MiniBar';
import ChartDataRow from '@/components/primitives/ChartDataRow';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import ImagePreviewModal, { type ImageView } from '@/components/primitives/ImagePreviewModal';
import ProtocolThumb from '@/components/primitives/ProtocolThumb';

const DATA_COLUMNS = ['Year', 'Marketing', 'Protocol', 'Max Speed', 'Compatible Connectors'];
const ALT_COLUMNS = ['Year', 'Protocol', 'Max Speed', 'Differences From Standard'];
const NAME_COL_WIDTH = 220;

const connectorNames = (s: DataProtocol) =>
  [...s.compatibleConnectors]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => c.name)
    .join(', ');

function Divider() {
  return <div className="h-px bg-divider" />;
}

type ModalSelection =
  | { kind: 'logo'; group: 'standard' | 'proprietary'; key: string }
  | { kind: 'wire'; group: 'standard' | 'proprietary' | 'alt'; key: string };

function dataSpecKey(spec: DataProtocol): string {
  return spec.marketingName + spec.protocol + spec.year;
}

function altModeKey(mode: AlternativeMode): string {
  return mode.name + mode.year;
}

function imageViewFor(spec: DataProtocol): ImageView {
  return {
    imagePath: spec.marketingIcon,
    label: 'Logo',
    details: [spec.protocol.replace('\n', ' ')],
    author: spec.marketingIconAuthor,
    license: spec.marketingIconLicense,
    sourceUrl: spec.marketingIconSource,
  };
}

function wireViewFor(diagram: ProtocolDiagram, protocolLabel: string): ImageView {
  const slug = protocolLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    label: 'Wire Sequence',
    imagePath: protocolDiagramDataUri(diagram, protocolLabel),
    downloadFilename: `${slug || diagram.id}-wire-protocol.svg`,
    wide: true,
  };
}

function ProtocolWireNotes({
  diagram,
  speed,
  organization,
  citation,
}: {
  diagram: ProtocolDiagram;
  speed: string;
  organization: string;
  citation?: SpecCitation;
}) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-modal-text-secondary">
      <p>{diagram.summary}</p>
      <div className="space-y-1.5">
        <p><span className="font-semibold text-modal-text">Max Speed:</span> {speed}</p>
        <p><span className="font-semibold text-modal-text">Organization:</span> {organization}</p>
        <p><span className="font-semibold text-modal-text">Signaling:</span> {diagram.signaling}</p>
        <p><span className="font-semibold text-modal-text">Framing:</span> {diagram.framing}</p>
        <p><span className="font-semibold text-modal-text">Flow Control:</span> {diagram.flowControl}</p>
      </div>
      {citation && (
        <div className="pt-1">
          <h3 className="font-semibold text-modal-text mb-1">Specification</h3>
          <DocumentationLink citation={citation} className="text-modal-link underline break-words">
            {citation.label} <ExternalLink size={11} className="inline align-baseline" />
          </DocumentationLink>
        </div>
      )}
    </div>
  );
}

function logScale(items: DataProtocol[] | AlternativeMode[], getSpeed: (x: DataProtocol | AlternativeMode) => number) {
  const speeds = items.map(getSpeed);
  const logSpeeds = speeds.map((v) => (v > 0 ? Math.log(v + 1) : 0));
  const logMax = logSpeeds.reduce((a, b) => Math.max(a, b), 0);
  return { logSpeeds, logMax };
}

function dataMatchesQuery(spec: DataProtocol, q: string): boolean {
  if (!q) return true;
  return (
    spec.marketingName.toLowerCase().includes(q) ||
    spec.protocol.toLowerCase().includes(q) ||
    spec.organization.toLowerCase().includes(q) ||
    spec.year.toLowerCase().includes(q) ||
    spec.maxDataSpeed.toLowerCase().includes(q) ||
    connectorNames(spec).toLowerCase().includes(q)
  );
}

function altMatchesQuery(mode: AlternativeMode, q: string): boolean {
  if (!q) return true;
  return (
    mode.name.toLowerCase().includes(q) ||
    mode.organization.toLowerCase().includes(q) ||
    mode.year.toLowerCase().includes(q) ||
    mode.maxSpeed.toLowerCase().includes(q) ||
    mode.differencesFromStandard.toLowerCase().includes(q)
  );
}

export function countDataMatches(query: string): {
  standard: number;
  proprietary: number;
  alt: number;
  total: number;
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      standard: dataProtocols.length,
      proprietary: proprietaryDataProtocols.length,
      alt: alternativeModes.length,
      total: dataProtocols.length + proprietaryDataProtocols.length + alternativeModes.length,
    };
  }
  const standard = dataProtocols.filter((s) => dataMatchesQuery(s, q)).length;
  const proprietary = proprietaryDataProtocols.filter((s) => dataMatchesQuery(s, q)).length;
  const alt = alternativeModes.filter((m) => altMatchesQuery(m, q)).length;
  return { standard, proprietary, alt, total: standard + proprietary + alt };
}

function DataRow({
  spec,
  barRatio,
  onLogoClick,
  onWireClick,
  hiddenColumns,
}: {
  spec: DataProtocol;
  barRatio: number;
  onLogoClick: (spec: DataProtocol) => void;
  onWireClick: (spec: DataProtocol) => void;
  hiddenColumns: Set<number>;
}) {
  const diagram = protocolDiagramForData(spec);

  return (
    <div className="flex items-start gap-4 py-2.5">
      {/* Year */}
      <div
        className="shrink-0 whitespace-nowrap text-data text-subtitle"
        style={{ width: YEAR_COL_WIDTH }}
      >
        {spec.year}
      </div>

      {/* Marketing icon + name */}
      <div className="shrink-0 flex items-center gap-2.5" style={{ width: NAME_COL_WIDTH }}>
        {spec.marketingIcon && (
          <button
            type="button"
            onClick={() => onLogoClick(spec)}
            aria-label={`View ${spec.marketingName} logo`}
            className="shrink-0 w-12 h-12 p-0.5 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
          >
            <img src={spec.marketingIcon} alt={spec.marketingName} className="w-full h-full object-contain" />
          </button>
        )}
        {spec.marketingIcon ? (
          <button
            type="button"
            onClick={() => onLogoClick(spec)}
            className="min-w-0 text-left text-sm font-semibold text-main hover:text-accent cursor-pointer transition-colors"
          >
            {spec.marketingName}
          </button>
        ) : (
          <span className="min-w-0 text-sm font-semibold text-main">{spec.marketingName}</span>
        )}
      </div>

      {/* Protocol wire chart thumbnail + protocol name + org */}
      <div className="flex-1 min-w-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onWireClick(spec)}
          aria-label={`View ${spec.protocol.replace('\n', ' ')} wire protocol chart`}
          title="View Host ↔ Device wire protocol chart"
          className="shrink-0 w-12 h-12 p-1 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
        >
          <ProtocolThumb diagram={diagram} />
        </button>
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onWireClick(spec)}
            className="text-left text-sm font-semibold text-main hover:text-accent whitespace-pre-line cursor-pointer transition-colors"
          >
            {spec.protocol}
          </button>
          <div className="text-xs text-muted mt-0.5">Org: {spec.organization}</div>
        </div>
      </div>

      {/* Speed + bar */}
      <div className="flex-1 min-w-0">
        <div className="text-data text-soft"><DocumentationLink citation={spec.citation}>{spec.maxDataSpeed}</DocumentationLink></div>
        <div className="mt-1.5"><MiniBar ratio={barRatio} /></div>
      </div>

      {/* Connectors */}
      {!hiddenColumns.has(4) && (
        <div className="flex-1 min-w-0 text-data text-subtitle">
          {spec.compatibleConnectors.length === 0 ? 'None' : connectorNames(spec)}
        </div>
      )}
    </div>
  );
}

export default function DataChart({ query = '' }: { query?: string }) {
  const { sort, onSort } = useSortableTable(0, false);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(0, false);
  const { sort: altSort, onSort: onAltSort } = useSortableTable(0, false);
  const [modal, setModal] = useState<ModalSelection | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([4]));

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  const q = query.trim().toLowerCase();

  // Compute reference log-max per group from full datasets so bars don't jump when filtering
  const stdLogMax = logScale(dataProtocols, (s) => parseSpeedGbps((s as DataProtocol).maxDataSpeed)).logMax;
  const propLogMax = Math.max(
    stdLogMax,
    logScale(proprietaryDataProtocols, (s) => parseSpeedGbps((s as DataProtocol).maxDataSpeed)).logMax,
  );
  const altLogMax = Math.max(
    stdLogMax,
    logScale(alternativeModes, (s) => parseSpeedGbps((s as AlternativeMode).maxSpeed)).logMax,
  );

  // Standard protocols
  const sorted = [...dataProtocols]
    .filter((s) => dataMatchesQuery(s, q))
    .sort((a, b) => {
      if (sort.column === 0) {
        const yearCmp = compareYears(a.year, b.year, sort.ascending);
        if (yearCmp !== 0) return yearCmp;
        const speedCmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed);
        return sort.ascending ? speedCmp : -speedCmp;
      }
      let cmp = 0;
      switch (sort.column) {
        case 1: cmp = a.marketingName.localeCompare(b.marketingName); break;
        case 2: cmp = a.protocol.localeCompare(b.protocol); break;
        case 3: cmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed); break;
        case 4: cmp = connectorNames(a).localeCompare(connectorNames(b)); break;
      }
      return sort.ascending ? cmp : -cmp;
    });

  // Proprietary protocols
  const sortedProp = [...proprietaryDataProtocols]
    .filter((s) => dataMatchesQuery(s, q))
    .sort((a, b) => {
      if (propSort.column === 0) {
        const yearCmp = compareYears(a.year, b.year, propSort.ascending);
        if (yearCmp !== 0) return yearCmp;
        const speedCmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed);
        return propSort.ascending ? speedCmp : -speedCmp;
      }
      let cmp = 0;
      switch (propSort.column) {
        case 1: cmp = a.marketingName.localeCompare(b.marketingName); break;
        case 2: cmp = a.protocol.localeCompare(b.protocol); break;
        case 3: cmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed); break;
        case 4: cmp = connectorNames(a).localeCompare(connectorNames(b)); break;
      }
      return propSort.ascending ? cmp : -cmp;
    });

  // Alt modes
  const sortedAlt = [...alternativeModes]
    .filter((m) => altMatchesQuery(m, q))
    .sort((a, b) => {
      if (altSort.column === 0) {
        const yearCmp = compareYears(a.year, b.year, altSort.ascending);
        if (yearCmp !== 0) return yearCmp;
        const speedCmp = parseSpeedGbps(a.maxSpeed) - parseSpeedGbps(b.maxSpeed);
        return altSort.ascending ? speedCmp : -speedCmp;
      }
      let cmp = 0;
      switch (altSort.column) {
        case 1: cmp = a.name.localeCompare(b.name); break;
        case 2: cmp = parseSpeedGbps(a.maxSpeed) - parseSpeedGbps(b.maxSpeed); break;
        case 3: cmp = a.differencesFromStandard.localeCompare(b.differencesFromStandard); break;
      }
      return altSort.ascending ? cmp : -cmp;
    });

  // Build active modal state (either Marketing Logo modal or Host ↔ Device Wire Protocol modal)
  const renderModal = () => {
    if (!modal) return null;

    if (modal.kind === 'logo') {
      const list = (modal.group === 'standard' ? sorted : sortedProp).filter((s) => Boolean(s.marketingIcon));
      const idx = list.findIndex((s) => dataSpecKey(s) === modal.key);
      if (idx < 0) return null;
      const active = list[idx];
      const prev = idx > 0 ? list[idx - 1] : null;
      const next = idx < list.length - 1 ? list[idx + 1] : null;
      return (
        <ImagePreviewModal
          name={active.marketingName}
          views={[imageViewFor(active)]}
          onClose={() => setModal(null)}
          onPrev={prev ? () => setModal({ kind: 'logo', group: modal.group, key: dataSpecKey(prev) }) : undefined}
          onNext={next ? () => setModal({ kind: 'logo', group: modal.group, key: dataSpecKey(next) }) : undefined}
          prevLabel={prev?.marketingName}
          nextLabel={next?.marketingName}
          positionLabel={`${idx + 1} / ${list.length}`}
        />
      );
    }

    if (modal.group === 'alt') {
      const idx = sortedAlt.findIndex((m) => altModeKey(m) === modal.key);
      if (idx < 0) return null;
      const active = sortedAlt[idx];
      const prev = idx > 0 ? sortedAlt[idx - 1] : null;
      const next = idx < sortedAlt.length - 1 ? sortedAlt[idx + 1] : null;
      const diagram = protocolDiagramForAltMode(active);
      return (
        <ImagePreviewModal
          name={active.name}
          views={[wireViewFor(diagram, active.name)]}
          notes={
            <ProtocolWireNotes
              diagram={diagram}
              speed={active.maxSpeed}
              organization={active.organization}
              citation={active.citation}
            />
          }
          onClose={() => setModal(null)}
          onPrev={prev ? () => setModal({ kind: 'wire', group: 'alt', key: altModeKey(prev) }) : undefined}
          onNext={next ? () => setModal({ kind: 'wire', group: 'alt', key: altModeKey(next) }) : undefined}
          prevLabel={prev?.name}
          nextLabel={next?.name}
          positionLabel={`${idx + 1} / ${sortedAlt.length}`}
        />
      );
    }

    const list = modal.group === 'standard' ? sorted : sortedProp;
    const idx = list.findIndex((s) => dataSpecKey(s) === modal.key);
    if (idx < 0) return null;
    const active = list[idx];
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx < list.length - 1 ? list[idx + 1] : null;
    const diagram = protocolDiagramForData(active);
    const activeName = active.protocol.replace('\n', ' ');
    return (
      <ImagePreviewModal
        name={activeName}
        views={[wireViewFor(diagram, activeName)]}
        notes={
          <ProtocolWireNotes
            diagram={diagram}
            speed={active.maxDataSpeed}
            organization={active.organization}
            citation={active.citation}
          />
        }
        onClose={() => setModal(null)}
        onPrev={prev ? () => setModal({ kind: 'wire', group: modal.group, key: dataSpecKey(prev) }) : undefined}
        onNext={next ? () => setModal({ kind: 'wire', group: modal.group, key: dataSpecKey(next) }) : undefined}
        prevLabel={prev?.protocol.replace('\n', ' ')}
        nextLabel={next?.protocol.replace('\n', ' ')}
        positionLabel={`${idx + 1} / ${list.length}`}
      />
    );
  };

  return (
    <div>
      <p className="text-xs text-muted mb-3">
        Click any protocol name or diagram thumbnail for its Host ↔ Device wire sequence. Speed bars use a logarithmic scale.
      </p>

      {/* Standard data protocols */}
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          <HeaderRow
            columns={DATA_COLUMNS}
            sortColumn={sort.column}
            ascending={sort.ascending}
            onSort={onSort}
            firstColWidth={YEAR_COL_WIDTH}
            fixedWidths={{ 1: NAME_COL_WIDTH }}
            hiddenColumns={hiddenColumns}
            toggleableColumns={[4]}
            onToggleColumn={toggleColumn}
          />
          <Divider />
          {sorted.length === 0 ? (
            <p className="text-sm text-dim py-3">No standard data protocols match &ldquo;{query.trim()}&rdquo;.</p>
          ) : (
            sorted.map((s, i) => {
              const speed = parseSpeedGbps(s.maxDataSpeed);
              const logSpeed = speed > 0 ? Math.log(speed + 1) : 0;
              return (
                <div key={dataSpecKey(s)}>
                  <DataRow
                    spec={s}
                    barRatio={stdLogMax > 0 ? logSpeed / stdLogMax : 0}
                    onLogoClick={(spec) => setModal({ kind: 'logo', group: 'standard', key: dataSpecKey(spec) })}
                    onWireClick={(spec) => setModal({ kind: 'wire', group: 'standard', key: dataSpecKey(spec) })}
                    hiddenColumns={hiddenColumns}
                  />
                  {i < sorted.length - 1 && <Divider />}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Proprietary */}
      <CollapsibleSubSection
        label="Proprietary / Third-Party"
        hint={q ? `${sortedProp.length} of ${proprietaryDataProtocols.length}` : `${proprietaryDataProtocols.length}`}
        initiallyExpanded={false}
        forceExpanded={Boolean(q && sortedProp.length > 0)}
      >
        {sortedProp.length === 0 ? (
          <p className="text-sm text-dim py-2">No proprietary data protocols match &ldquo;{query.trim()}&rdquo;.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[760px]">
              <HeaderRow
                columns={DATA_COLUMNS}
                sortColumn={propSort.column}
                ascending={propSort.ascending}
                onSort={onPropSort}
                firstColWidth={YEAR_COL_WIDTH}
                fixedWidths={{ 1: NAME_COL_WIDTH }}
                hiddenColumns={hiddenColumns}
                toggleableColumns={[4]}
                onToggleColumn={toggleColumn}
              />
              <Divider />
              {sortedProp.map((s, i) => {
                const speed = parseSpeedGbps(s.maxDataSpeed);
                const logSpeed = speed > 0 ? Math.log(speed + 1) : 0;
                return (
                  <div key={dataSpecKey(s)}>
                    <DataRow
                      spec={s}
                      barRatio={propLogMax > 0 ? logSpeed / propLogMax : 0}
                      onLogoClick={(spec) => setModal({ kind: 'logo', group: 'proprietary', key: dataSpecKey(spec) })}
                      onWireClick={(spec) => setModal({ kind: 'wire', group: 'proprietary', key: dataSpecKey(spec) })}
                      hiddenColumns={hiddenColumns}
                    />
                    {i < sortedProp.length - 1 && <Divider />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CollapsibleSubSection>

      {/* Alt modes */}
      <CollapsibleSubSection
        label="USB-C Alternate Modes"
        hint={q ? `${sortedAlt.length} of ${alternativeModes.length}` : `${alternativeModes.length}`}
        initiallyExpanded={false}
        forceExpanded={Boolean(q && sortedAlt.length > 0)}
      >
        {sortedAlt.length === 0 ? (
          <p className="text-sm text-dim py-2">No alternate modes match &ldquo;{query.trim()}&rdquo;.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[760px]">
              <HeaderRow
                columns={ALT_COLUMNS}
                sortColumn={altSort.column}
                ascending={altSort.ascending}
                onSort={onAltSort}
                firstColWidth={YEAR_COL_WIDTH}
                fixedWidths={{ 1: NAME_COL_WIDTH }}
              />
              <Divider />
              {sortedAlt.map((s, i) => {
                const speed = parseSpeedGbps(s.maxSpeed);
                const logSpeed = speed > 0 ? Math.log(speed + 1) : 0;
                const diagram = protocolDiagramForAltMode(s);
                return (
                  <div key={altModeKey(s)}>
                    <ChartDataRow
                      name={s.name}
                      subtitle={s.organization}
                      onNameClick={() => setModal({ kind: 'wire', group: 'alt', key: altModeKey(s) })}
                      nameLeading={
                        <button
                          type="button"
                          onClick={() => setModal({ kind: 'wire', group: 'alt', key: altModeKey(s) })}
                          aria-label={`View ${s.name} wire protocol chart`}
                          title="View Host ↔ Device wire protocol chart"
                          className="shrink-0 w-12 h-12 p-1 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
                        >
                          <ProtocolThumb diagram={diagram} />
                        </button>
                      }
                      year={s.year}
                      valueText={<DocumentationLink citation={s.citation}>{s.maxSpeed}</DocumentationLink>}
                      barRatio={altLogMax > 0 ? logSpeed / altLogMax : 0}
                      extraText={s.differencesFromStandard}
                      nameColWidth={NAME_COL_WIDTH}
                    />
                    {i < sortedAlt.length - 1 && <Divider />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CollapsibleSubSection>

      {renderModal()}
    </div>
  );
}
