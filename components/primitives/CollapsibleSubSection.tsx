'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleSubSectionProps {
  label: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
}

export default function CollapsibleSubSection({
  label,
  children,
  initiallyExpanded = true,
}: CollapsibleSubSectionProps) {
  const [expanded, setExpanded] = useState(initiallyExpanded);

  return (
    <div className="mt-4">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex items-center gap-1.5 w-full text-left cursor-pointer mb-0.5"
      >
        <span className="text-lg font-semibold tracking-[1.2px] text-white/38 uppercase">
          {label}
        </span>
        {expanded ? (
          <ChevronUp size={18} className="text-white/38" />
        ) : (
          <ChevronDown size={18} className="text-white/38" />
        )}
        <div className="flex-1 h-px bg-white/7 ml-2.5" />
      </button>
      {expanded && <div>{children}</div>}
    </div>
  );
}
