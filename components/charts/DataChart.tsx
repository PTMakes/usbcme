'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { dataProtocols, proprietaryDataProtocols } from '@/data/dataProtocols';
import { alternativeModes } from '@/data/alternativeModes';
import type { DataProtocol, AlternativeMode } from '@/data/types';
import { parseSpeedGbps } from '@/lib/parsers';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow from '@/components/primitives/HeaderRow';
import MiniBar from '@/components/primitives/MiniBar';
import ChartDataRow from '@/components/primitives/ChartDataRow';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import ImagePreviewModal, { type ImageView } from '@/components/primitives/ImagePreviewModal';

const DATA_COLUMNS = ['Year', 'Marketing', 'Protocol', 'Max Speed', 'Compatible Connectors'];
const ALT_COLUMNS = ['Year', 'Protocol', 'Max Speed', 'Differences From Standard'];

function Divider() {
  return <div className="h-px bg-divider" />;
}

type ModalState = ImageView & { name: string };

function logScale(items: DataProtocol[] | AlternativeMode[], getSpeed: (x: DataProtocol | AlternativeMode) => number) {
  const speeds = items.map(getSpeed);
  const logSpeeds = speeds.map((v) => (v > 0 ? Math.log(v + 1) : 0));
  const logMax = logSpeeds.reduce((a, b) => Math.max(a, b), 0);
  return { logSpeeds, logMax };
}

function DataRow({
  spec,
  barRatio,
  onImageClick,
  hiddenColumns,
}: {
  spec: DataProtocol;
  barRatio: number;
  onImageClick: (m: ModalState) => void;
  hiddenColumns: Set<number>;
}) {
  return (
    <div className="flex items-start gap-4 py-2.5">
      {/* Year */}
      <div className="w-[60px] shrink-0 text-data text-subtitle">{spec.year}</div>

      {/* Marketing icon + name */}
      <div className="w-[220px] shrink-0 flex items-center gap-2">
        {spec.marketingIcon && (
        <button
          onClick={() =>
            onImageClick({
              imagePath: spec.marketingIcon,
              name: spec.marketingName,
              label: 'Logo',
              author: spec.marketingIconAuthor,
              license: spec.marketingIconLicense,
              sourceUrl: spec.marketingIconSource,
            })
          }
          className="shrink-0 w-12 h-12 p-0.5 rounded-lg bg-image-bg cursor-pointer hover:opacity-90"
        >
          <img src={spec.marketingIcon} alt={spec.marketingName} className="w-full h-full object-contain" />
        </button>
        )}
        <span className="text-data font-semibold text-main">{spec.marketingName}</span>
      </div>

      {/* Protocol + org */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-main whitespace-pre-line">{spec.protocol}</div>
        <div className="text-xs text-muted mt-0.5">Org: {spec.organization}</div>
      </div>

      {/* Speed + bar */}
      <div className="flex-1 min-w-0">
        <div className="text-data text-soft"><DocumentationLink citation={spec.citation}>{spec.maxDataSpeed}</DocumentationLink></div>
        <div className="mt-1.5"><MiniBar ratio={barRatio} /></div>
      </div>

      {/* Connectors */}
      {!hiddenColumns.has(4) && (
        <div className="flex-1 min-w-0 text-data text-subtitle">
          {spec.compatibleConnectors.length === 0
            ? '—'
            : spec.compatibleConnectors.map((c) => c.name).join(', ')}
        </div>
      )}
    </div>
  );
}

export default function DataChart() {
  const { sort, onSort } = useSortableTable(0, true);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(0, true);
  const { sort: altSort, onSort: onAltSort } = useSortableTable(0, true);
  const [modal, setModal] = useState<ModalState | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([4]));

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  // Standard protocols
  const sorted = [...dataProtocols].sort((a, b) => {
    let cmp = 0;
    switch (sort.column) {
      case 0: cmp = compareYears(a.year, b.year); break;
      case 1: cmp = a.marketingName.localeCompare(b.marketingName); break;
      case 2: cmp = a.protocol.localeCompare(b.protocol); break;
      case 3: cmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed); break;
      case 4: cmp = a.compatibleConnectors.map((c) => c.name).join(', ')
        .localeCompare(b.compatibleConnectors.map((c) => c.name).join(', ')); break;
    }
    return sort.ascending ? cmp : -cmp;
  });

  const { logSpeeds: stdLogSpeeds, logMax } = logScale(sorted, (s) =>
    parseSpeedGbps((s as DataProtocol).maxDataSpeed)
  );

  // Proprietary protocols
  const sortedProp = [...proprietaryDataProtocols].sort((a, b) => {
    let cmp = 0;
    switch (propSort.column) {
      case 0: cmp = compareYears(a.year, b.year); break;
      case 1: cmp = a.marketingName.localeCompare(b.marketingName); break;
      case 2: cmp = a.protocol.localeCompare(b.protocol); break;
      case 3: cmp = parseSpeedGbps(a.maxDataSpeed) - parseSpeedGbps(b.maxDataSpeed); break;
      case 4: cmp = a.compatibleConnectors.map((c) => c.name).join(', ')
        .localeCompare(b.compatibleConnectors.map((c) => c.name).join(', ')); break;
    }
    return propSort.ascending ? cmp : -cmp;
  });

  // Alt modes
  const sortedAlt = [...alternativeModes].sort((a, b) => {
    let cmp = 0;
    switch (altSort.column) {
      case 0: cmp = compareYears(a.year, b.year); break;
      case 1: cmp = a.name.localeCompare(b.name); break;
      case 2: cmp = parseSpeedGbps(a.maxSpeed) - parseSpeedGbps(b.maxSpeed); break;
      case 3: cmp = a.differencesFromStandard.localeCompare(b.differencesFromStandard); break;
    }
    return altSort.ascending ? cmp : -cmp;
  });

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[760px]">
        {/* Standard data protocols */}
        <HeaderRow
          columns={DATA_COLUMNS}
          sortColumn={sort.column}
          ascending={sort.ascending}
          onSort={onSort}
          firstColWidth={60}
          fixedWidths={{ 1: 220 }}
          hiddenColumns={hiddenColumns}
          toggleableColumns={[4]}
          onToggleColumn={toggleColumn}
        />
        <Divider />
        {sorted.map((s, i) => (
          <div key={s.marketingName + s.protocol + s.year}>
            <DataRow spec={s} barRatio={logMax > 0 ? stdLogSpeeds[i] / logMax : 0} onImageClick={setModal} hiddenColumns={hiddenColumns} />
            {i < sorted.length - 1 && <Divider />}
          </div>
        ))}

        {/* Proprietary */}
        <CollapsibleSubSection label="Proprietary / Third-Party" initiallyExpanded={false}>
          <HeaderRow
            columns={DATA_COLUMNS}
            sortColumn={propSort.column}
            ascending={propSort.ascending}
            onSort={onPropSort}
            firstColWidth={50}
            fixedWidths={{ 1: 200 }}
            hiddenColumns={hiddenColumns}
            toggleableColumns={[4]}
            onToggleColumn={toggleColumn}
          />
          <Divider />
          {sortedProp.map((s, i) => {
            const speed = parseSpeedGbps(s.maxDataSpeed);
            const logSpeed = speed > 0 ? Math.log(speed + 1) : 0;
            return (
              <div key={s.marketingName + s.protocol + s.year}>
                <DataRow spec={s} barRatio={logMax > 0 ? logSpeed / logMax : 0} onImageClick={setModal} hiddenColumns={hiddenColumns} />
                {i < sortedProp.length - 1 && <Divider />}
              </div>
            );
          })}
        </CollapsibleSubSection>

        {/* Alt modes */}
        <CollapsibleSubSection label="USB-C Alternate Modes" initiallyExpanded={false}>
          <HeaderRow
            columns={ALT_COLUMNS}
            sortColumn={altSort.column}
            ascending={altSort.ascending}
            onSort={onAltSort}
            firstColWidth={50}
            fixedWidths={{ 1: 200 }}
          />
          <Divider />
          {sortedAlt.map((s, i) => {
            const speed = parseSpeedGbps(s.maxSpeed);
            const logSpeed = speed > 0 ? Math.log(speed + 1) : 0;
            return (
              <div key={s.name + s.year}>
                <ChartDataRow
                  name={s.name}
                  subtitle={s.organization}
                  year={s.year}
                  valueText={<DocumentationLink citation={s.citation}>{s.maxSpeed}</DocumentationLink>}
                  barRatio={logMax > 0 ? logSpeed / logMax : 0}
                  extraText={s.differencesFromStandard}
                  nameColWidth={200}
                />
                {i < sortedAlt.length - 1 && <Divider />}
              </div>
            );
          })}
        </CollapsibleSubSection>
      </div>

      {modal && (
        <ImagePreviewModal name={modal.name} views={[modal]} onClose={() => setModal(null)} />
      )}
    </div>
  );
}
