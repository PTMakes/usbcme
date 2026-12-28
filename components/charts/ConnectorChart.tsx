'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { connectors, proprietaryConnectors } from '@/data/connectors';
import { connectorDetails } from '@/data/connectorDetails';
import { connectorDimensions, connectorDrawings } from '@/data/connectorDrawings.generated';
import type { Connector, DataProtocol, DocKind, PowerProtocol, SpecCitation } from '@/data/types';
import {
  maxDataSpecFor, maxPdSpecFor, allDataSpecsFor, allPdSpecsFor, allProprietaryDataSpecsFor, allProprietaryPdSpecsFor,
} from '@/lib/lookups';
import { parseSpeedGbps } from '@/lib/parsers';
import { describePower, protocolWatts } from '@/lib/power';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow, { YEAR_COL_WIDTH } from '@/components/primitives/HeaderRow';
import MiniBar from '@/components/primitives/MiniBar';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import ImagePreviewModal, { type ImageView } from '@/components/primitives/ImagePreviewModal';

const STD_MAX_SPEED_GBPS = 80; // USB4 Gen 4x2
const STD_MAX_POWER_WATTS = 240; // USB PD 3.1 EPR

const COLUMNS = [
  'Year', 'Connector', 'Family',
  'All Data Protocols', 'Max Data Speed', 'All Power Protocols', 'Max Power Output',
];
const TOGGLEABLE_COLUMNS = [2, 3, 4, 5, 6];
const FIXED_WIDTHS = { 1: 300, 2: 115 };

const DOC_KINDS: Record<DocKind, string> = {
  official: 'Official',
  manufacturer: 'Manufacturer datasheet',
  reference: 'Independent reference',
};

interface RowData {
  spec: Connector;
  dataProtocol: string;
  dataSpeed: string;
  dataCitation?: SpecCitation;
  dataSpeedGbps: number;
  pdProtocols: string;
  pdPower: string;
  powerCitation?: SpecCitation;
  pdWatts: number;
  dataBarRatio: number;
  powerBarRatio: number;
}

/** Each connector uses its generated mating-face views and pinout diagram. */
function imageViews(conn: Connector): ImageView[] {
  return connectorDrawings[conn.id].map((d) => ({
    label: d.label,
    imagePath: d.path,
    wide: d.kind === 'pinout',
    sourceUrl: d.sourceUrl,
    sourceLabel: `Drawn from: ${d.source}`,
    details: [
      ...(d.kind === 'pinout'
        ? []
        : [`${d.fidelity === 'estimated' ? 'Estimated: ' : ''}${d.widthMm.toFixed(2)} × ${d.heightMm.toFixed(2)} mm`]),
      ...(d.caveat ? [d.caveat] : []),
    ],
  }));
}

function ConnectorNotes({ connector }: { connector: Connector }) {
  const { docs, note, deprecated } = connectorDetails[connector.id];

  return (
    <div className="space-y-3 text-sm leading-relaxed text-modal-text-secondary">
      {deprecated && <p className="font-medium text-modal-text">Deprecated {deprecated}</p>}
      {note && <p>{note}</p>}
      <div className="space-y-2">
        <h3 className="font-semibold text-modal-text">Dimensions</h3>
        {connectorDimensions[connector.id].map((dimension) => (
          <div key={dimension.kind}>
            <p className="font-medium text-modal-text">
              {dimension.kind === 'plug' ? 'Plug' : 'Receptacle'}{' '}
              {dimension.status === 'not-applicable' ? '— not applicable' :
                dimension.widthMm === undefined ? '— dimensions unavailable' :
                  `${dimension.status === 'approximate' ? '≈ ' : ''}${dimension.widthMm} × ${dimension.heightMm}${dimension.depthMm !== undefined ? ` × ${dimension.depthMm}` : ''} mm (${dimension.basis})`}
              {dimension.source.startsWith('https://') && (
                <DocumentationLink citation={{ url: dimension.source, label: `Source for ${connector.name} ${dimension.kind} dimensions` }} className="ml-1 text-modal-link hover:underline"
                  ariaLabel={`Source for ${connector.name} ${dimension.kind} dimensions`}>
                  <ExternalLink size={12} className="inline align-baseline" />
                </DocumentationLink>
              )}
            </p>
            {dimension.note && dimension.status !== 'unavailable' && dimension.status !== 'not-applicable' && (
              <p className="mt-0.5">{dimension.note}</p>
            )}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold text-modal-text">Documentation</h3>
        {docs.map((d) => (
          <div key={d.url}>
            <DocumentationLink citation={d} className="text-modal-link underline break-words">
              {d.label} <ExternalLink size={11} className="inline align-baseline" />
            </DocumentationLink>
            <p className="text-xs text-modal-text-muted">
              {DOC_KINDS[d.kind]}{d.url.includes('#page=') ? ` · PDF p. ${d.url.split('#page=')[1]}` : ' · Web reference'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function buildRows(
  source: Connector[], sortCol: number, ascending: boolean, includeProprietary = false,
): RowData[] {
  const raw = source.map((s) => {
    let allDataSpecs = allDataSpecsFor(s);
    let maxData = maxDataSpecFor(s);
    let pdSpecs = allPdSpecsFor(s);
    let maxPd: PowerProtocol | null = maxPdSpecFor(s) ?? null;
    if (includeProprietary) {
      allDataSpecs = [...allDataSpecs, ...allProprietaryDataSpecsFor(s)];
      pdSpecs = [...pdSpecs, ...allProprietaryPdSpecsFor(s)];
      maxData = allDataSpecs.reduce<DataProtocol | undefined>(
        (best, d) => (!best || parseSpeedGbps(d.maxDataSpeed) > parseSpeedGbps(best.maxDataSpeed) ? d : best),
        undefined,
      );
      maxPd = pdSpecs.reduce<PowerProtocol | null>(
        (best, p) => (!best || protocolWatts(p) > protocolWatts(best) ? p : best),
        null,
      );
    }
    const maxWatts = maxPd ? protocolWatts(maxPd) : 0;
    const speedGbps = maxData ? parseSpeedGbps(maxData.maxDataSpeed) : 0;

    return {
      spec: s,
      dataProtocol: allDataSpecs.length === 0 ? 'None' : allDataSpecs.map((d) => d.protocol).join(', '),
      dataCitation: maxData?.citation,
      powerCitation: maxPd?.citation,
      dataSpeed: maxData?.maxDataSpeed ?? 'None',
      dataSpeedGbps: speedGbps,
      pdProtocols: pdSpecs.length === 0 ? 'None' : pdSpecs.map((p) => p.protocol).join(', '),
      pdPower: maxPd ? describePower(maxPd) : 'None',
      pdWatts: maxWatts,
    };
  });

  const maxSpeedScale = raw.reduce((m, r) => Math.max(m, r.dataSpeedGbps), STD_MAX_SPEED_GBPS);
  const maxPowerScale = raw.reduce((m, r) => Math.max(m, r.pdWatts), STD_MAX_POWER_WATTS);
  const logMaxSpeed = Math.log(maxSpeedScale + 1);

  const items: RowData[] = raw.map((r) => ({
    ...r,
    dataBarRatio: r.dataSpeedGbps > 0 && logMaxSpeed > 0 ? Math.log(r.dataSpeedGbps + 1) / logMaxSpeed : 0,
    powerBarRatio: maxPowerScale > 0 ? r.pdWatts / maxPowerScale : 0,
  }));

  items.sort((a, b) => {
    if (sortCol === 0) {
      const yearCmp = compareYears(a.spec.yearCreated, b.spec.yearCreated, ascending);
      return yearCmp !== 0 ? yearCmp : a.spec.sortOrder - b.spec.sortOrder;
    }
    let cmp = 0;
    switch (sortCol) {
      case 1: cmp = a.spec.name.localeCompare(b.spec.name); break;
      case 2: cmp = a.spec.sortOrder - b.spec.sortOrder; break;
      case 3: cmp = a.dataProtocol.localeCompare(b.dataProtocol); break;
      case 4: cmp = a.dataSpeedGbps - b.dataSpeedGbps; break;
      case 5: cmp = a.pdProtocols.localeCompare(b.pdProtocols); break;
      case 6: cmp = a.pdWatts - b.pdWatts; break;
    }
    if (cmp !== 0) return ascending ? cmp : -cmp;
    return a.spec.sortOrder - b.spec.sortOrder;
  });

  return items;
}

function rowMatchesQuery(row: RowData, q: string): boolean {
  if (!q) return true;
  return (
    row.spec.name.toLowerCase().includes(q) ||
    row.spec.family.toLowerCase().includes(q) ||
    row.spec.yearCreated.toLowerCase().includes(q) ||
    row.dataProtocol.toLowerCase().includes(q) ||
    row.dataSpeed.toLowerCase().includes(q) ||
    row.pdProtocols.toLowerCase().includes(q) ||
    row.pdPower.toLowerCase().includes(q)
  );
}

export function countConnectorMatches(query: string): { standard: number; proprietary: number; total: number } {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      standard: connectors.length,
      proprietary: proprietaryConnectors.length,
      total: connectors.length + proprietaryConnectors.length,
    };
  }
  const standard = buildRows(connectors, 2, true).filter((r) => rowMatchesQuery(r, q)).length;
  const proprietary = buildRows(proprietaryConnectors, 2, true, true).filter((r) => rowMatchesQuery(r, q)).length;
  return { standard, proprietary, total: standard + proprietary };
}

function Divider() {
  return <div className="h-px bg-divider" />;
}

interface ConnectorRowProps {
  data: RowData;
  hiddenColumns: Set<number>;
  onImageClick: (conn: Connector) => void;
}

function ConnectorRow({ data, hiddenColumns, onImageClick }: ConnectorRowProps) {
  const { spec } = data;
  const views = imageViews(spec);

  const colContent: [number, React.ReactNode][] = [
    [0, (
      <div
        key={0}
        className="shrink-0 whitespace-nowrap text-data text-subtitle"
        style={{ width: YEAR_COL_WIDTH }}
      >
        {spec.yearCreated}
      </div>
    )],
    [1, (
      <div key={1} className="shrink-0 flex items-center gap-2.5" style={{ width: FIXED_WIDTHS[1] }}>
        {views.length > 0 && (
          <button
            type="button"
            onClick={() => onImageClick(spec)}
            aria-label={`View ${spec.name} drawings and pinout`}
            className="shrink-0 w-12 h-12 p-0.5 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
          >
            <img src={views[0].imagePath} alt="" className="w-full h-full object-contain" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onImageClick(spec)}
          className="min-w-0 text-left text-sm font-semibold text-main hover:text-accent cursor-pointer transition-colors"
        >
          {spec.name}
        </button>
      </div>
    )],
    [2, (
      <div
        key={2}
        className="shrink-0 text-data text-subtitle"
        style={{ width: FIXED_WIDTHS[2] }}
      >
        {spec.family}
      </div>
    )],
    [3, <div key={3} className="flex-1 min-w-0 text-data text-soft whitespace-pre-line">{data.dataProtocol}</div>],
    [4, (
      <div key={4} className="flex-1 min-w-0">
        <div className="text-data text-soft"><DocumentationLink citation={data.dataCitation}>{data.dataSpeed}</DocumentationLink></div>
        <div className="mt-1.5"><MiniBar ratio={data.dataBarRatio} /></div>
      </div>
    )],
    [5, <div key={5} className="flex-1 min-w-0 text-data text-soft">{data.pdProtocols}</div>],
    [6, (
      <div key={6} className="flex-1 min-w-0">
        <div className="text-data text-soft"><DocumentationLink citation={data.powerCitation}>{data.pdPower}</DocumentationLink></div>
        <div className="mt-1.5"><MiniBar ratio={data.powerBarRatio} /></div>
      </div>
    )],
  ];

  return (
    <div className="flex items-start gap-4 py-2.5">
      {colContent.filter(([i]) => !hiddenColumns.has(i)).map(([, node]) => node)}
    </div>
  );
}

function SubTable({
  items, hiddenColumns, onToggleColumn, onImageClick, sortCol, ascending, onSort,
}: {
  items: RowData[];
  hiddenColumns: Set<number>;
  onToggleColumn: (col: number) => void;
  onImageClick: (conn: Connector) => void;
  sortCol: number;
  ascending: boolean;
  onSort: (col: number) => void;
}) {
  return (
    <>
      <HeaderRow
        columns={COLUMNS}
        sortColumn={sortCol}
        ascending={ascending}
        onSort={onSort}
        firstColWidth={YEAR_COL_WIDTH}
        fixedWidths={FIXED_WIDTHS}
        hiddenColumns={hiddenColumns}
        toggleableColumns={TOGGLEABLE_COLUMNS}
        onToggleColumn={onToggleColumn}
      />
      <Divider />
      {items.map((item, i) => (
        <div key={item.spec.id}>
          <ConnectorRow data={item} hiddenColumns={hiddenColumns} onImageClick={onImageClick} />
          {i < items.length - 1 && <Divider />}
        </div>
      ))}
    </>
  );
}

type ModalSelection = { group: 'standard' | 'proprietary'; id: string };

export default function ConnectorChart({ query = '' }: { query?: string }) {
  const { sort, onSort } = useSortableTable(2, true);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(2, true);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([3, 5]));
  const [modal, setModal] = useState<ModalSelection | null>(null);

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  const q = query.trim().toLowerCase();
  const items = buildRows(connectors, sort.column, sort.ascending).filter((r) => rowMatchesQuery(r, q));
  const propItems = buildRows(proprietaryConnectors, propSort.column, propSort.ascending, true).filter((r) =>
    rowMatchesQuery(r, q),
  );

  const activeList = modal ? (modal.group === 'standard' ? items : propItems) : [];
  const modalIndex = modal ? activeList.findIndex((item) => item.spec.id === modal.id) : -1;
  const activeConnector = modalIndex >= 0 ? activeList[modalIndex].spec : null;
  const prevConnector = modalIndex > 0 ? activeList[modalIndex - 1].spec : null;
  const nextConnector = modalIndex >= 0 && modalIndex < activeList.length - 1 ? activeList[modalIndex + 1].spec : null;

  return (
    <div>
      <p className="text-xs text-muted mb-3">
        Click any connector for scaled drawings, pinout, and dimensions. Speed bars use a logarithmic scale.
      </p>

      <div className="overflow-x-auto">
        <div className="min-w-[820px]">
          <HeaderRow
            columns={COLUMNS}
            sortColumn={sort.column}
            ascending={sort.ascending}
            onSort={onSort}
            firstColWidth={YEAR_COL_WIDTH}
            fixedWidths={FIXED_WIDTHS}
            hiddenColumns={hiddenColumns}
            toggleableColumns={TOGGLEABLE_COLUMNS}
            onToggleColumn={toggleColumn}
          />
          <Divider />

          {items.length === 0 ? (
            <p className="text-sm text-dim py-3">No standard connectors match &ldquo;{query.trim()}&rdquo;.</p>
          ) : (
            items.map((item, i) => (
              <div key={item.spec.id}>
                <ConnectorRow
                  data={item}
                  hiddenColumns={hiddenColumns}
                  onImageClick={(conn) => setModal({ group: 'standard', id: conn.id })}
                />
                {i < items.length - 1 && <Divider />}
              </div>
            ))
          )}
        </div>
      </div>

      <CollapsibleSubSection
        label="Proprietary / Third-Party"
        hint={q ? `${propItems.length} of ${proprietaryConnectors.length}` : `${proprietaryConnectors.length}`}
        initiallyExpanded={false}
        forceExpanded={Boolean(q && propItems.length > 0)}
      >
        {propItems.length === 0 ? (
          <p className="text-sm text-dim py-2">No proprietary connectors match &ldquo;{query.trim()}&rdquo;.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[820px]">
              <SubTable
                items={propItems}
                hiddenColumns={hiddenColumns}
                onToggleColumn={toggleColumn}
                onImageClick={(conn) => setModal({ group: 'proprietary', id: conn.id })}
                sortCol={propSort.column}
                ascending={propSort.ascending}
                onSort={onPropSort}
              />
            </div>
          </div>
        )}
      </CollapsibleSubSection>

      {modal && activeConnector && (
        <ImagePreviewModal
          name={activeConnector.name}
          views={imageViews(activeConnector)}
          notes={<ConnectorNotes connector={activeConnector} />}
          onClose={() => setModal(null)}
          onPrev={prevConnector ? () => setModal({ group: modal.group, id: prevConnector.id }) : undefined}
          onNext={nextConnector ? () => setModal({ group: modal.group, id: nextConnector.id }) : undefined}
          prevLabel={prevConnector?.name}
          nextLabel={nextConnector?.name}
          positionLabel={`${modalIndex + 1} / ${activeList.length}`}
        />
      )}
    </div>
  );
}
