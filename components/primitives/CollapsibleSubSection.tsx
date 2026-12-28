'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useParentSectionKey } from '@/components/primitives/SectionCard';
import { slugifyKey, usePersistedBool } from '@/lib/usePersistedBool';

interface CollapsibleSubSectionProps {
  label: string;
  /** Optional subtle count/hint shown next to the subsection label. */
  hint?: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
  /** When true (e.g. active search filter), forces subsection open without mutating persisted state. */
  forceExpanded?: boolean;
  /** Optional explicit persistence key (namespaced under parent SectionCard). */
  storageKey?: string;
}

export default function CollapsibleSubSection({
  label,
  hint,
  children,
  initiallyExpanded = true,
  forceExpanded = false,
  storageKey,
}: CollapsibleSubSectionProps) {
  const parentKey = useParentSectionKey();
  const subKey = storageKey ?? slugifyKey(label);
  const fullKey = parentKey ? `usbcme:section:${parentKey}:${subKey}` : `usbcme:subsection:${subKey}`;
  const [persistedExpanded, toggleExpanded] = usePersistedBool(fullKey, initiallyExpanded);
  const expanded = forceExpanded || persistedExpanded;

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={toggleExpanded}
        aria-expanded={expanded}
        className="flex items-center gap-1.5 w-full text-left cursor-pointer"
      >
        <span className="text-base sm:text-lg font-semibold tracking-[1.2px] text-muted uppercase">
          {label}
        </span>
        {expanded ? (
          <ChevronUp size={18} className="text-muted shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-muted shrink-0" />
        )}
        {hint && (
          <span className="text-xs font-medium text-dim ml-1.5 shrink-0">
            ({hint})
          </span>
        )}
        <div className="flex-1 h-px bg-divider ml-2.5" />
      </button>
      {expanded && <div className="pt-3">{children}</div>}
    </div>
  );
}
