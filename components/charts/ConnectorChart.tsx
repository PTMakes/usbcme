'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { connectors, proprietaryConnectors } from '@/data/connectors';
import { connectorDetails } from '@/data/connectorDetails';
import { connectorDimensions, connectorDrawings } from '@/data/connectorDrawings.generated';
import type { Connector, DataProtocol, DocKind, PowerProtocol, SpecCitation } from '@/data/types';
import {
  maxDataSpecFor, allDataSpecsFor, allPdSpecsFor, allProprietaryDataSpecsFor, allProprietaryPdSpecsFor,
} from '@/lib/lookups';
import { parseSpeedGbps } from '@/lib/parsers';
import { describePower, protocolWatts } from '@/lib/power';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow from '@/components/primitives/HeaderRow';
import MiniBar from '@/components/primitives/MiniBar';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import ImagePreviewModal, { type ImageView } from '@/components/primitives/ImagePreviewModal';

const MAX_SPEED_SCALE = 80; // Gbps
const MAX_POWER_SCALE = 240; // Watts

const COLUMNS = [
  'Year', 'Connector',
  'All Data Protocols', 'Max Data Speed', 'All Power Protocols', 'Max Power Output',
];
const TOGGLEABLE_COLUMNS = [2, 3, 4, 5];
const FIXED_WIDTHS = { 1: 300 };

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

/** Each connector uses its generated mating-face views. */
function imageViews(conn: Connector): ImageView[] {
  return connectorDrawings[conn.id].map((d) => ({
    label: d.label,
    imagePath: d.path,
    sourceUrl: d.sourceUrl,
    sourceLabel: `Drawn from: ${d.source}`,
    details: [
      `${d.fidelity === 'estimated' ? 'Estimated: ' : ''}${d.widthMm.toFixed(2)} × ${d.heightMm.toFixed(2)} mm`,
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
  const items: RowData[] = source.map((s) => {
    let allDataSpecs = allDataSpecsFor(s);
    let maxData = maxDataSpecFor(s);
    let pdSpecs = allPdSpecsFor(s);
    let maxPd = pdSpecs.length > 0 ? pdSpecs[pdSpecs.length - 1] : null;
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
      dataProtocol: allDataSpecs.length === 0 ? '—' : allDataSpecs.map((d) => d.protocol).join(', '),
      dataCitation: maxData?.citation,
      powerCitation: maxPd?.citation,
      dataSpeed: maxData?.maxDataSpeed ?? '—',
      dataSpeedGbps: speedGbps,
      pdProtocols: pdSpecs.length === 0 ? '—' : pdSpecs.map((p) => p.protocol).join(', '),
      pdPower: maxPd ? describePower(maxPd) : '—',
      pdWatts: maxWatts,
      dataBarRatio: speedGbps / MAX_SPEED_SCALE,
      powerBarRatio: maxWatts / MAX_POWER_SCALE,
    };
  });

  items.sort((a, b) => {
    let cmp = 0;
    switch (sortCol) {
      case 0: cmp = compareYears(a.spec.yearCreated, b.spec.yearCreated); break;
      case 1: cmp = a.spec.name.localeCompare(b.spec.name); break;
      case 2: cmp = a.dataProtocol.localeCompare(b.dataProtocol); break;
      case 3: cmp = a.dataSpeedGbps - b.dataSpeedGbps; break;
      case 4: cmp = a.pdProtocols.localeCompare(b.pdProtocols); break;
      case 5: cmp = a.pdWatts - b.pdWatts; break;
    }
    return ascending ? cmp : -cmp;
  });

  return items;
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
    [0, <div key={0} className="w-[60px] shrink-0 text-data text-subtitle">{spec.yearCreated}</div>],
    [1, (
      <div key={1} className="shrink-0 flex items-center gap-2.5" style={{ width: FIXED_WIDTHS[1] }}>
        {views.length > 0 && (
          <button
            onClick={() => onImageClick(spec)}
            aria-label={`View ${spec.name} images`}
            className="shrink-0 w-12 h-12 p-0.5 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
          >
            <img src={views[0].imagePath} alt="" className="w-full h-full object-contain" />
          </button>
        )}
        <div className="min-w-0 text-sm font-semibold text-main">{spec.name}</div>
      </div>
    )],
    [2, <div key={2} className="flex-1 min-w-0 text-data text-soft whitespace-pre-line">{data.dataProtocol}</div>],
    [3, (
      <div key={3} className="flex-1 min-w-0">
        <div className="text-data text-soft"><DocumentationLink citation={data.dataCitation}>{data.dataSpeed}</DocumentationLink></div>
        <div className="mt-1.5"><MiniBar ratio={data.dataBarRatio} /></div>
      </div>
    )],
    [4, <div key={4} className="flex-1 min-w-0 text-data text-soft">{data.pdProtocols}</div>],
    [5, <div key={5} className="flex-1 min-w-0 text-data text-soft"><DocumentationLink citation={data.powerCitation}>{data.pdPower}</DocumentationLink></div>],
  ];

  return (
    <div className="flex items-start gap-4 py-2.5">
      {colContent.filter(([i]) => !hiddenColumns.has(i)).map(([, node]) => node)}
    </div>
  );
}

function SubTable({
  source, hiddenColumns, onImageClick, sortCol, ascending, onSort, includeProprietary = false,
}: {
  source: Connector[];
  includeProprietary?: boolean;
  hiddenColumns: Set<number>;
  onImageClick: (conn: Connector) => void;
  sortCol: number;
  ascending: boolean;
  onSort: (col: number) => void;
}) {
  const items = buildRows(source, sortCol, ascending, includeProprietary);
  return (
    <>
      <HeaderRow
        columns={COLUMNS}
        sortColumn={sortCol}
        ascending={ascending}
        onSort={onSort}
        firstColWidth={60}
        fixedWidths={FIXED_WIDTHS}
        hiddenColumns={hiddenColumns}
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

export default function ConnectorChart() {
  const { sort, onSort } = useSortableTable(0, false);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(0, true);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([2, 4]));
  const [modal, setModal] = useState<Connector | null>(null);

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  const items = buildRows(connectors, sort.column, sort.ascending);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[760px]">
        <HeaderRow
          columns={COLUMNS}
          sortColumn={sort.column}
          ascending={sort.ascending}
          onSort={onSort}
          firstColWidth={60}
          fixedWidths={FIXED_WIDTHS}
          hiddenColumns={hiddenColumns}
          toggleableColumns={TOGGLEABLE_COLUMNS}
          onToggleColumn={toggleColumn}
        />
        <Divider />

        {items.map((item, i) => (
          <div key={item.spec.id}>
            <ConnectorRow data={item} hiddenColumns={hiddenColumns} onImageClick={setModal} />
            {i < items.length - 1 && <Divider />}
          </div>
        ))}

        <CollapsibleSubSection label="Proprietary / Third-Party" initiallyExpanded={false}>
          <SubTable
            source={proprietaryConnectors}
            includeProprietary
            hiddenColumns={hiddenColumns}
            onImageClick={setModal}
            sortCol={propSort.column}
            ascending={propSort.ascending}
            onSort={onPropSort}
          />
        </CollapsibleSubSection>
      </div>

      {modal && (
        <ImagePreviewModal
          name={modal.name}
          views={imageViews(modal)}
          notes={<ConnectorNotes connector={modal} />}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
