'use client';

import { ChevronUp, ChevronDown, Columns3 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

interface HeaderRowProps {
  columns: string[];
  sortColumn: number;
  ascending: boolean;
  onSort: (col: number) => void;
  /** Column index → fixed pixel width. Column 0 is always fixed at firstColWidth. */
  fixedWidths?: Record<number, number>;
  /** Width of column 0 in px. Default 200. */
  firstColWidth?: number;
  hiddenColumns?: Set<number>;
  /** Columns that can be toggled on/off. If provided, shows the column toggle button. */
  toggleableColumns?: number[];
  onToggleColumn?: (col: number) => void;
}

export default function HeaderRow({
  columns,
  sortColumn,
  ascending,
  onSort,
  fixedWidths = {},
  firstColWidth = 200,
  hiddenColumns = new Set(),
  toggleableColumns,
  onToggleColumn,
}: HeaderRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  return (
    <div className="flex items-start gap-4">
      {columns.map((col, i) => {
        if (hiddenColumns.has(i)) return null;

        const isSorted = i === sortColumn;
        const isFirst = i === 0;
        const fixedWidth = isFirst ? firstColWidth : fixedWidths[i];

        const cell = (
          <button
            key={i}
            onClick={() => onSort(i)}
            className="flex items-center gap-0.5 cursor-pointer text-left"
            style={fixedWidth !== undefined ? { width: fixedWidth, flexShrink: 0 } : { flex: 1, minWidth: 0 }}
          >
            <span className="text-fine font-semibold tracking-[1.2px] text-white/38 uppercase truncate">
              {col}
            </span>
            {isSorted && (
              ascending
                ? <ChevronUp size={11} className="text-white/38 shrink-0" />
                : <ChevronDown size={11} className="text-white/38 shrink-0" />
            )}
          </button>
        );

        return cell;
      })}

      {toggleableColumns && onToggleColumn && (
        <div className="relative ml-1 shrink-0" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="text-white/38 hover:text-white/60 cursor-pointer"
            title="Show / hide columns"
          >
            <Columns3 size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-6 z-10 bg-card border border-white/10 rounded-md shadow-lg min-w-[180px] py-1">
              {toggleableColumns.map((ci) => (
                <button
                  key={ci}
                  onClick={() => onToggleColumn(ci)}
                  className="flex items-center gap-2 w-full px-3 py-1.5 text-data text-white/80 hover:bg-white/5 cursor-pointer text-left"
                >
                  <span className={`w-3.5 h-3.5 border rounded-sm flex items-center justify-center text-icon shrink-0 ${hiddenColumns.has(ci) ? 'border-white/30' : 'border-accent bg-accent/20 text-accent'}`}>
                    {!hiddenColumns.has(ci) && '✓'}
                  </span>
                  {columns[ci]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
