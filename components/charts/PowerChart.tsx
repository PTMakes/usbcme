'use client';

import DocumentationLink from '@/components/primitives/DocumentationLink';

import { useState } from 'react';
import { powerProtocols, proprietaryPowerProtocols } from '@/data/powerProtocols';
import type { PowerProtocol } from '@/data/types';
import { parseMaxVoltage, parseAmperage } from '@/lib/parsers';
import { formatProtocolWatts, protocolWatts } from '@/lib/power';
import { compareYears, useSortableTable } from '@/lib/sort';
import HeaderRow, { YEAR_COL_WIDTH } from '@/components/primitives/HeaderRow';
import ChartDataRow from '@/components/primitives/ChartDataRow';
import CollapsibleSubSection from '@/components/primitives/CollapsibleSubSection';
import CcPinsGuide from '@/components/charts/CcPinsGuide';

const STD_MAX_POWER = 240; // Watts — standard USB PD 3.1 EPR scale
const PROP_MAX_POWER = proprietaryPowerProtocols.reduce((m, p) => Math.max(m, protocolWatts(p)), STD_MAX_POWER);

const COLUMNS = ['Year', 'Protocol', 'Family', 'Max Wattage', 'Voltages', 'Max Amperage', 'Compatible Connectors'];
const NAME_COL_WIDTH = 220;
const FAMILY_COL_WIDTH = 115;
const FIXED_WIDTHS = { 1: NAME_COL_WIDTH, 2: FAMILY_COL_WIDTH };

const CC_GUIDE_KEYWORDS = ['cc', 'cc1', 'cc2', 'resistor', 'rp', 'rd', 'ra', 'vconn', 'e-marker', 'emarker', 'bmc', '5.1', 'pull-up', 'pull-down'];

function Divider() {
  return <div className="h-px bg-divider" />;
}

const connectorNames = (s: PowerProtocol) =>
  [...s.compatibleConnectors]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => c.name)
    .join(', ');

function powerMatchesQuery(s: PowerProtocol, q: string): boolean {
  if (!q) return true;
  return (
    s.protocol.toLowerCase().includes(q) ||
    s.family.toLowerCase().includes(q) ||
    s.vendor.toLowerCase().includes(q) ||
    s.year.toLowerCase().includes(q) ||
    s.voltages.toLowerCase().includes(q) ||
    s.maxAmperage.toLowerCase().includes(q) ||
    formatProtocolWatts(s).toLowerCase().includes(q) ||
    connectorNames(s).toLowerCase().includes(q)
  );
}

export function ccGuideMatchesQuery(query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return false;
  return CC_GUIDE_KEYWORDS.some((kw) => q.includes(kw) || kw.includes(q));
}

export function countPowerMatches(query: string): {
  standard: number;
  proprietary: number;
  ccGuide: boolean;
  total: number;
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      standard: powerProtocols.length,
      proprietary: proprietaryPowerProtocols.length,
      ccGuide: true,
      total: powerProtocols.length + proprietaryPowerProtocols.length,
    };
  }
  const standard = powerProtocols.filter((p) => powerMatchesQuery(p, q)).length;
  const proprietary = proprietaryPowerProtocols.filter((p) => powerMatchesQuery(p, q)).length;
  const ccGuide = ccGuideMatchesQuery(q);
  return { standard, proprietary, ccGuide, total: standard + proprietary + (ccGuide ? 1 : 0) };
}

/** `column` indexes COLUMNS. */
function compareBy(column: number, a: PowerProtocol, b: PowerProtocol): number {
  switch (column) {
    case 0: return compareYears(a.year, b.year);
    case 1: return a.protocol.localeCompare(b.protocol);
    case 2: return a.sortOrder - b.sortOrder;
    case 3: return protocolWatts(a) - protocolWatts(b);
    case 4: return parseMaxVoltage(a.voltages) - parseMaxVoltage(b.voltages);
    case 5: return parseAmperage(a.maxAmperage) - parseAmperage(b.maxAmperage);
    case 6: return connectorNames(a).localeCompare(connectorNames(b));
    default: return 0;
  }
}

function sortBy(list: readonly PowerProtocol[], column: number, ascending: boolean): PowerProtocol[] {
  return [...list].sort((a, b) => {
    if (column === 0) {
      const yearCmp = compareYears(a.year, b.year, ascending);
      return yearCmp !== 0 ? yearCmp : a.sortOrder - b.sortOrder;
    }
    const cmp = compareBy(column, a, b);
    if (cmp !== 0) return ascending ? cmp : -cmp;
    return a.sortOrder - b.sortOrder;
  });
}

export default function PowerChart({ query = '' }: { query?: string }) {
  const { sort, onSort } = useSortableTable(2, true);
  const { sort: propSort, onSort: onPropSort } = useSortableTable(2, true);
  const [hiddenColumns, setHiddenColumns] = useState<Set<number>>(new Set([6]));

  function toggleColumn(col: number) {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });
  }

  const q = query.trim().toLowerCase();
  const sorted = sortBy(powerProtocols.filter((p) => powerMatchesQuery(p, q)), sort.column, sort.ascending);
  const sortedProp = sortBy(
    proprietaryPowerProtocols.filter((p) => powerMatchesQuery(p, q)),
    propSort.column,
    propSort.ascending,
  );
  const ccMatches = ccGuideMatchesQuery(q);

  return (
    <div>
      {/* Standard power protocols */}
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
            toggleableColumns={[2, 6]}
            onToggleColumn={toggleColumn}
          />
          <Divider />
          {sorted.length === 0 ? (
            <p className="text-sm text-dim py-3">No standard power protocols match &ldquo;{query.trim()}&rdquo;.</p>
          ) : (
            sorted.map((s, i) => {
              const watts = protocolWatts(s);
              return (
                <div key={s.protocol + s.year}>
                  <ChartDataRow
                    year={s.year}
                    name={s.protocol}
                    family={hiddenColumns.has(2) ? undefined : s.family}
                    familyColWidth={FAMILY_COL_WIDTH}
                    valueText={<DocumentationLink citation={s.citation}>{formatProtocolWatts(s)}</DocumentationLink>}
                    barRatio={watts / STD_MAX_POWER}
                    extraText={<DocumentationLink citation={s.citation}>{s.voltages}</DocumentationLink>}
                    col4={<span className="text-data text-subtitle"><DocumentationLink citation={s.citation}>{s.maxAmperage}</DocumentationLink></span>}
                    col5={hiddenColumns.has(6) ? undefined : (
                      <span className="text-data text-subtitle">
                        {s.compatibleConnectors.length === 0 ? 'None' : connectorNames(s)}
                      </span>
                    )}
                    nameColWidth={NAME_COL_WIDTH}
                  />
                  {i < sorted.length - 1 && <Divider />}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* USB-C CC pins & resistor power negotiation guide (outside table min-width for responsive mobile reading) */}
      <CollapsibleSubSection
        label="USB-C CC Pins & Resistor Power Negotiation"
        hint="Interactive"
        initiallyExpanded={true}
        forceExpanded={Boolean(q && ccMatches)}
      >
        <CcPinsGuide />
      </CollapsibleSubSection>

      {/* Proprietary power protocols */}
      <CollapsibleSubSection
        label="Proprietary / Third-Party"
        hint={q ? `${sortedProp.length} of ${proprietaryPowerProtocols.length}` : `${proprietaryPowerProtocols.length}`}
        initiallyExpanded={false}
        forceExpanded={Boolean(q && sortedProp.length > 0)}
      >
        {sortedProp.length === 0 ? (
          <p className="text-sm text-dim py-2">No proprietary power protocols match &ldquo;{query.trim()}&rdquo;.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[820px]">
              <HeaderRow
                columns={COLUMNS}
                sortColumn={propSort.column}
                ascending={propSort.ascending}
                onSort={onPropSort}
                firstColWidth={YEAR_COL_WIDTH}
                fixedWidths={FIXED_WIDTHS}
                hiddenColumns={hiddenColumns}
                toggleableColumns={[2, 6]}
                onToggleColumn={toggleColumn}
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
                      family={hiddenColumns.has(2) ? undefined : s.family}
                      familyColWidth={FAMILY_COL_WIDTH}
                      valueText={<DocumentationLink citation={s.citation}>{formatProtocolWatts(s)}</DocumentationLink>}
                      barRatio={PROP_MAX_POWER > 0 ? watts / PROP_MAX_POWER : 0}
                      extraText={<DocumentationLink citation={s.citation}>{s.voltages}</DocumentationLink>}
                      col4={<span className="text-data text-subtitle"><DocumentationLink citation={s.citation}>{s.maxAmperage}</DocumentationLink></span>}
                      col5={hiddenColumns.has(6) ? undefined : (
                        <span className="text-data text-subtitle">
                          {s.compatibleConnectors.length === 0 ? 'None' : connectorNames(s)}
                        </span>
                      )}
                      nameColWidth={NAME_COL_WIDTH}
                    />
                    {i < sortedProp.length - 1 && <Divider />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CollapsibleSubSection>
    </div>
  );
}
