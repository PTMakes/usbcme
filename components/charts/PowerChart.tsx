'use client';

import { powerProtocols, proprietaryPowerProtocols } from '@/data/powerProtocols';
import type { PowerProtocol } from '@/data/types';
import { parseMaxVoltage, parseAmperage, formatWatts } from '@/lib/parsers';
import { useSortableTable } from '@/lib/sort';
import HeaderRow from '@/components/primitives/HeaderRow';
import ChartDataRow from '@/components/primitives/ChartDataRow';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';

const MAX_POWER = 240; // Watts — bar scale

const STD_COLUMNS = ['Year', 'Protocol', 'Max Wattage', 'Voltages', 'Max Amperage', 'Connectors'];
const PROP_COLUMNS = ['Protocol', 'Year', 'Max Wattage', 'Voltages'];

function Divider() {
  return <div className="h-px bg-white/7" />;
}

function maxWatts(s: PowerProtocol): number {
  return parseMaxVoltage(s.voltages) * parseAmperage(s.maxAmperage);
}

export default function PowerChart() {
  // Standard sort: col 0 = Year, col 1 = Protocol
  const { sort, onSort } = useSortableTable(1, true);
  // Proprietary sort: col 0 = Protocol, col 1 = Year
  const { sort: propSort, onSort: onPropSort } = useSortableTable(1, true);

  const sorted = [...powerProtocols].sort((a, b) => {
    let cmp = 0;
    switch (sort.column) {
      case 0: cmp = a.year.localeCompare(b.year); break;
      case 1: cmp = a.protocol.localeCompare(b.protocol); break;
      case 2: cmp = a.voltages.localeCompare(b.voltages); break;
      case 3: cmp = parseAmperage(a.maxAmperage) - parseAmperage(b.maxAmperage); break;
      case 4: cmp = a.compatibleConnectors.map((c) => c.name).join(', ')
        .localeCompare(b.compatibleConnectors.map((c) => c.name).join(', ')); break;
    }
    return sort.ascending ? cmp : -cmp;
  });

  const sortedProp = [...proprietaryPowerProtocols].sort((a, b) => {
    let cmp = 0;
    switch (propSort.column) {
      case 0: cmp = a.protocol.localeCompare(b.protocol); break;
      case 1: cmp = a.year.localeCompare(b.year); break;
      case 2: cmp = a.voltages.localeCompare(b.voltages); break;
    }
    return propSort.ascending ? cmp : -cmp;
  });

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
        />
        <Divider />
        {sorted.map((s, i) => {
          const watts = maxWatts(s);
          return (
            <div key={s.protocol + s.year}>
              <ChartDataRow
                year={s.year}
                name={s.protocol}
                valueText={formatWatts(watts)}
                barRatio={watts / MAX_POWER}
                extraText={s.voltages}
                col4={<span className="text-data text-white/54">{s.maxAmperage}</span>}
                col5={
                  <span className="text-data text-white/54">
                    {s.compatibleConnectors.length === 0
                      ? '—'
                      : s.compatibleConnectors.map((c) => c.name).join(', ')}
                  </span>
                }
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
            firstColWidth={220}
            fixedWidths={{ 1: 60 }}
          />
          <Divider />
          {sortedProp.map((s, i) => {
            const watts = maxWatts(s);
            return (
              <div key={s.protocol + s.year}>
                <ChartDataRow
                  year={s.year}
                  name={s.protocol}
                  subtitle={s.vendor}
                  valueText={formatWatts(watts)}
                  barRatio={watts / MAX_POWER}
                  extraText={s.voltages}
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
