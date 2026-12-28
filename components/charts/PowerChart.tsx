'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { powerProtocols, proprietaryPowerProtocols } from '@/data/powerProtocols';
import type { PowerProtocol } from '@/data/types';
import { parseMaxVoltage, parseAmperage } from '@/lib/parsers';
import { formatProtocolWatts, protocolWatts } from '@/lib/power';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow from '@/components/primitives/HeaderRow';
import ChartDataRow from '@/components/primitives/ChartDataRow';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';

const MAX_POWER = 240; // Watts — bar scale

const STD_COLUMNS = ['Year', 'Protocol', 'Max Wattage', 'Voltages', 'Max Amperage', 'Compatible Connectors'];
const PROP_COLUMNS = ['Year', 'Protocol', 'Max Wattage', 'Voltages'];

function Divider() {
  return <div className="h-px bg-divider" />;
}

const connectorNames = (s: PowerProtocol) => s.compatibleConnectors.map((c) => c.name).join(', ');

/** `column` indexes STD_COLUMNS; PROP_COLUMNS is its first four entries. */
function compareBy(column: number, a: PowerProtocol, b: PowerProtocol): number {
  switch (column) {
    case 0: return compareYears(a.year, b.year);
    case 1: return a.protocol.localeCompare(b.protocol);
    case 2: return protocolWatts(a) - protocolWatts(b);
    case 3: return parseMaxVoltage(a.voltages) - parseMaxVoltage(b.voltages);
    case 4: return parseAmperage(a.maxAmperage) - parseAmperage(b.maxAmperage);
    case 5: return connectorNames(a).localeCompare(connectorNames(b));
    default: return 0;
  }
}

function sortBy(list: readonly PowerProtocol[], column: number, ascending: boolean): PowerProtocol[] {
  return [...list].sort((a, b) => (ascending ? 1 : -1) * compareBy(column, a, b));
}

export default function PowerChart() {
  const { sort, onSort } = useSortableTable(1, true);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(0, true);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([5]));

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  const sorted = sortBy(powerProtocols, sort.column, sort.ascending);
  const sortedProp = sortBy(proprietaryPowerProtocols, propSort.column, propSort.ascending);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[760px]">
        {/* Standard power protocols */}
        <HeaderRow
          columns={STD_COLUMNS}
          sortColumn={sort.column}
          ascending={sort.ascending}
          onSort={onSort}
          firstColWidth={60}
          fixedWidths={{ 1: 220 }}
          hiddenColumns={hiddenColumns}
          toggleableColumns={[5]}
          onToggleColumn={toggleColumn}
        />
        <Divider />
        {sorted.map((s, i) => {
          const watts = protocolWatts(s);
          return (
            <div key={s.protocol + s.year}>
              <ChartDataRow
                year={s.year}
                name={s.protocol}
                valueText={<DocumentationLink citation={s.citation}>{formatProtocolWatts(s)}</DocumentationLink>}
                barRatio={watts / MAX_POWER}
                extraText={<DocumentationLink citation={s.citation}>{s.voltages}</DocumentationLink>}
                col4={<span className="text-data text-subtitle"><DocumentationLink citation={s.citation}>{s.maxAmperage}</DocumentationLink></span>}
                col5={hiddenColumns.has(5) ? undefined : (
                  <span className="text-data text-subtitle">
                    {s.compatibleConnectors.length === 0
                      ? '—'
                      : s.compatibleConnectors.map((c) => c.name).join(', ')}
                  </span>
                )}
                nameColWidth={220}
              />
              {i < sorted.length - 1 && <Divider />}
            </div>
          );
        })}

        {/* Proprietary power protocols */}
        <CollapsibleSubSection label="Proprietary / Third-Party" initiallyExpanded={false}>
          <HeaderRow
            columns={PROP_COLUMNS}
            sortColumn={propSort.column}
            ascending={propSort.ascending}
            onSort={onPropSort}
            firstColWidth={60}
            fixedWidths={{ 1: 220 }}
          />
          <Divider />
          {sortedProp.map((s, i) => {
            const watts = protocolWatts(s);
            return (
              <div key={s.protocol + s.year}>
                <ChartDataRow
                  year={s.year}
                  name={s.protocol}
                  subtitle={s.vendor}
                  valueText={<DocumentationLink citation={s.citation}>{formatProtocolWatts(s)}</DocumentationLink>}
                  barRatio={watts / MAX_POWER}
                  extraText={<DocumentationLink citation={s.citation}>{s.voltages}</DocumentationLink>}
                  nameColWidth={220}
                />
                {i < sortedProp.length - 1 && <Divider />}
              </div>
            );
          })}
        </CollapsibleSubSection>
      </div>
    </div>
  );
}
