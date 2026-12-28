'use client';

import { createContext, useContext } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { slugifyKey, usePersistedBool } from '@/lib/usePersistedBool';

const SectionKeyContext = createContext<string>('');

export function useParentSectionKey(): string {
  return useContext(SectionKeyContext);
}

interface SectionCardProps {
  label: string;
  /** Optional subtle summary/count shown alongside the section heading. */
  hint?: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
  /** When true (e.g. active search filter), forces section open without mutating persisted state. */
  forceExpanded?: boolean;
  /** When true (e.g. active search with 0 matches), collapses section without mutating persisted state. */
  forceCollapsed?: boolean;
  /** Optional explicit persistence key (defaults to a slug of `label`). */
  storageKey?: string;
}

export default function SectionCard({
  label,
  hint,
  children,
  initiallyExpanded = true,
  forceExpanded = false,
  forceCollapsed = false,
  storageKey,
}: SectionCardProps) {
  const sectionKey = storageKey ?? slugifyKey(label);
  const [persistedExpanded, toggleExpanded] = usePersistedBool(`usbcme:section:${sectionKey}`, initiallyExpanded);
  const expanded = forceCollapsed ? false : forceExpanded || persistedExpanded;

  return (
    <SectionKeyContext.Provider value={sectionKey}>
      <div className="bg-card rounded-lg">
        <div className="px-5 py-4">
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 cursor-pointer w-full text-left"
          >
            <span className="text-lg font-bold tracking-[2px] text-accent uppercase">
              {label}
            </span>
            {expanded ? (
              <ChevronUp size={18} className="text-accent shrink-0" />
            ) : (
              <ChevronDown size={18} className="text-accent shrink-0" />
            )}
            {hint && (
              <span className="text-xs font-medium tracking-wide text-muted ml-auto">
                {hint}
              </span>
            )}
          </button>
        </div>
        {expanded && <div className="px-5 pt-2 pb-5">{children}</div>}
      </div>
    </SectionKeyContext.Provider>
  );
}
