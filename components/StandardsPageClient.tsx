'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { DocumentationProvider } from '@/components/primitives/DocumentationLink';
import SectionCard from '@/components/primitives/SectionCard';
import IntroSection from '@/components/page-sections/IntroSection';
import GlossarySection, { GLOSSARY_COUNT, countGlossaryMatches } from '@/components/page-sections/GlossarySection';
import ConnectorChart, { countConnectorMatches } from '@/components/charts/ConnectorChart';
import DataChart, { countDataMatches } from '@/components/charts/DataChart';
import PowerChart, { countPowerMatches } from '@/components/charts/PowerChart';

export default function StandardsPageClient() {
  const [query, setQuery] = useState('');
  const trimmed = query.trim();
  const isSearching = trimmed.length > 0;

  const glossaryMatches = countGlossaryMatches(trimmed);
  const connectorMatches = countConnectorMatches(trimmed);
  const dataMatches = countDataMatches(trimmed);
  const powerMatches = countPowerMatches(trimmed);
  const totalMatches = glossaryMatches + connectorMatches.total + dataMatches.total + powerMatches.total;

  return (
    <DocumentationProvider>
      <main className="max-w-8xl mx-auto px-4 py-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
          <h1 className="text-lg font-bold tracking-[3px] text-accent uppercase">
            USB Standards
          </h1>

          <div className="relative w-full sm:w-80">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && query) {
                  e.preventDefault();
                  setQuery('');
                }
              }}
              placeholder="Filter connectors, protocols, 240W…"
              aria-label="Filter USB standards"
              className="w-full rounded-lg bg-card border border-white/10 pl-9 pr-8 py-2 text-sm text-main placeholder:text-muted focus:outline-none focus:border-accent/60 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-main cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {isSearching && (
          <p className="text-xs text-dim">
            {totalMatches === 0
              ? `No entries match "${trimmed}".`
              : `Showing ${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'} for "${trimmed}".`}
          </p>
        )}

        {!isSearching && (
          <SectionCard label="INTRODUCTION">
            <IntroSection />
          </SectionCard>
        )}

        <SectionCard
          label="GLOSSARY"
          hint={isSearching ? `${glossaryMatches} match${glossaryMatches === 1 ? '' : 'es'}` : `${GLOSSARY_COUNT} terms`}
          initiallyExpanded={false}
          forceExpanded={isSearching && glossaryMatches > 0}
          forceCollapsed={isSearching && glossaryMatches === 0}
        >
          <GlossarySection query={trimmed} />
        </SectionCard>

        <SectionCard
          label="CONNECTORS"
          hint={
            isSearching
              ? `${connectorMatches.total} match${connectorMatches.total === 1 ? '' : 'es'}`
              : `${connectorMatches.standard} standard · ${connectorMatches.proprietary} proprietary`
          }
          forceExpanded={isSearching && connectorMatches.total > 0}
          forceCollapsed={isSearching && connectorMatches.total === 0}
        >
          <ConnectorChart query={trimmed} />
        </SectionCard>

        <SectionCard
          label="DATA PROTOCOLS"
          hint={
            isSearching
              ? `${dataMatches.total} match${dataMatches.total === 1 ? '' : 'es'}`
              : `${dataMatches.standard} standard · ${dataMatches.proprietary} proprietary · ${dataMatches.alt} alt modes`
          }
          initiallyExpanded={false}
          forceExpanded={isSearching && dataMatches.total > 0}
          forceCollapsed={isSearching && dataMatches.total === 0}
        >
          <DataChart query={trimmed} />
        </SectionCard>

        <SectionCard
          label="POWER PROTOCOLS"
          hint={
            isSearching
              ? `${powerMatches.total} match${powerMatches.total === 1 ? '' : 'es'}`
              : `${powerMatches.standard} standard · CC Pins guide · ${powerMatches.proprietary} proprietary`
          }
          initiallyExpanded={false}
          forceExpanded={isSearching && powerMatches.total > 0}
          forceCollapsed={isSearching && powerMatches.total === 0}
        >
          <PowerChart query={trimmed} />
        </SectionCard>
      </main>
    </DocumentationProvider>
  );
}
