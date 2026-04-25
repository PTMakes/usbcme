'use client';

import { useState } from 'react';
import { connectors, proprietaryConnectors } from '@/data/connectors';
import type { Connector } from '@/data/types';
import { maxDataSpecFor, allDataSpecsFor, allPdSpecsFor } from '@/lib/lookups';
import { parseSpeedGbps, parseMaxVoltage, parseAmperage } from '@/lib/parsers';
import { useSortableTable } from '@/lib/sort';
import HeaderRow from '@/components/primitives/HeaderRow';
import MiniBar from '@/components/primitives/MiniBar';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import ImagePreviewModal from '@/components/primitives/ImagePreviewModal';

const MAX_SPEED_SCALE = 80; // Gbps
const MAX_POWER_SCALE = 240; // Watts

const COLUMNS = ['Year', 'Connector', 'All Data Protocols', 'Max Data Speed', 'All Power Protocols', 'Max Power Output'];
const TOGGLEABLE_COLUMNS = [2, 3, 4, 5];

interface RowData {
  spec: Connector;
  dataProtocol: string;
  dataSpeed: string;
  dataSpeedGbps: number;
  pdProtocols: string;
  pdPower: string;
  dataBarRatio: number;
  powerBarRatio: number;
}

function buildRows(source: Connector[], sortCol: number, ascending: boolean): RowData[] {
  const items: RowData[] = source.map((s) => {
    const allDataSpecs = allDataSpecsFor(s);
    const maxData = maxDataSpecFor(s);
    const pdSpecs = allPdSpecsFor(s);
    const maxPd = pdSpecs.length > 0 ? pdSpecs[pdSpecs.length - 1] : null;
    const maxVoltage = maxPd ? parseMaxVoltage(maxPd.voltages) : 0;
    const maxAmps = maxPd ? parseAmperage(maxPd.maxAmperage) : 0;
    const maxWatts = maxVoltage * maxAmps;
    const speedGbps = maxData ? parseSpeedGbps(maxData.maxDataSpeed) : 0;

    return {
      spec: s,
      dataProtocol: allDataSpecs.length === 0 ? '—' : allDataSpecs.map((d) => d.protocol).join(', '),
      dataSpeed: maxData?.maxDataSpeed ?? '—',
      dataSpeedGbps: speedGbps,
      pdProtocols: pdSpecs.length === 0 ? '—' : pdSpecs.map((p) => p.protocol).join(', '),
      pdPower: maxPd
        ? `${maxVoltage.toFixed(0)}V × ${maxPd.maxAmperage} = ${Math.round(maxWatts)}W`
        : '—',
      dataBarRatio: speedGbps / MAX_SPEED_SCALE,
      powerBarRatio: maxWatts / MAX_POWER_SCALE,
    };
  });

  items.sort((a, b) => {
    let cmp = 0;
    switch (sortCol) {
      case 0: cmp = a.spec.yearCreated.localeCompare(b.spec.yearCreated); break;
      case 1: cmp = a.spec.name.localeCompare(b.spec.name); break;
      case 2: cmp = a.dataProtocol.localeCompare(b.dataProtocol); break;
      case 3: cmp = a.dataSpeedGbps - b.dataSpeedGbps; break;
      case 4: cmp = a.pdProtocols.localeCompare(b.pdProtocols); break;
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

  const colContent: [number, React.ReactNode][] = [
    [0, <div key={0} className="w-[60px] shrink-0 text-data text-subtitle">{spec.yearCreated}</div>],
    [1, (
      <div key={1} className="w-[240px] shrink-0 flex items-center gap-2.5">
        {spec.imagePath && (
          <button
            onClick={() => onImageClick(spec)}
            className="shrink-0 w-12 h-12 p-0.5 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
          >
            <img src={spec.imagePath} alt={spec.name} className="w-full h-full object-contain" />
          </button>
        )}
        <span className="text-sm font-semibold text-main">{spec.name}</span>
      </div>
    )],
    [2, <div key={2} className="flex-1 min-w-0 text-data text-soft whitespace-pre-line">{data.dataProtocol}</div>],
    [3, (
      <div key={3} className="flex-1 min-w-0">
        <div className="text-data text-soft">{data.dataSpeed}</div>
        <div className="mt-1.5"><MiniBar ratio={data.dataBarRatio} /></div>
      </div>
    )],
    [4, <div key={4} className="flex-1 min-w-0 text-data text-soft">{data.pdProtocols}</div>],
    [5, <div key={5} className="flex-1 min-w-0 text-data text-soft">{data.pdPower}</div>],
  ];

  return (
    <div className="flex items-start gap-4 py-2.5">
      {colContent.filter(([i]) => !hiddenColumns.has(i)).map(([, node]) => node)}
    </div>
  );
}

function SubTable({
  source, hiddenColumns, onImageClick, sortCol, ascending, onSort,
}: {
  source: Connector[];
  hiddenColumns: Set<number>;
  onImageClick: (conn: Connector) => void;
  sortCol: number;
  ascending: boolean;
  onSort: (col: number) => void;
}) {
  const items = buildRows(source, sortCol, ascending);
  return (
    <>
      <HeaderRow
        columns={COLUMNS}
        sortColumn={sortCol}
        ascending={ascending}
        onSort={onSort}
        firstColWidth={60}
        fixedWidths={{ 1: 240 }}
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
      <div className="min-w-[650px]">
        <HeaderRow
          columns={COLUMNS}
          sortColumn={sort.column}
          ascending={sort.ascending}
          onSort={onSort}
          firstColWidth={60}
          fixedWidths={{ 1: 240 }}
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
            hiddenColumns={hiddenColumns}
            onImageClick={setModal}
            sortCol={propSort.column}
            ascending={propSort.ascending}
            onSort={onPropSort}
          />
        </CollapsibleSubSection>
      </div>

      {modal?.imagePath && (
        <ImagePreviewModal
          open={true}
          onClose={() => setModal(null)}
          imagePath={modal.imagePath}
          name={modal.name}
          author={modal.imageAuthor}
          license={modal.imageLicense}
          sourceUrl={modal.imageSource}
        />
      )}
    </div>
  );
}
