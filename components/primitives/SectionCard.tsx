'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionCardProps {
  label: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
}

export default function SectionCard({ label, children, initiallyExpanded = true }: SectionCardProps) {
  const [expanded, setExpanded] = useState(initiallyExpanded);

  return (
    <div className="bg-card rounded-lg">
      <div className="px-4 py-4">
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-2 cursor-pointer w-full text-left"
        >
          <span className="text-lg font-bold tracking-[2px] text-accent uppercase">
            {label}
          </span>
          {expanded ? (
            <ChevronUp size={18} className="text-accent" />
          ) : (
            <ChevronDown size={18} className="text-accent" />
          )}
        </button>
      </div>
      {expanded && <div className="px-5 pt-3.5 pb-5">{children}</div>}
    </div>
  );
}
