'use client';

import { ChevronUp, ChevronDown, Columns3 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

export const YEAR_COL_WIDTH = 80;

interface HeaderRowProps {
  columns: string[];
  sortColumn: number;
  ascending: boolean;
  onSort: (col: number) => void;
  /** Column index → fixed pixel width. Column 0 is always fixed at firstColWidth. */
  fixedWidths?: Record<number, number>;
  /** Width of column 0 in px. Default YEAR_COL_WIDTH. */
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
  firstColWidth = YEAR_COL_WIDTH,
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
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const visibleIndices = columns
    .map((_, i) => i)
    .filter((i) => !hiddenColumns.has(i));
  const lastVisibleIndex = visibleIndices[visibleIndices.length - 1];
  const hasToggleMenu = Boolean(toggleableColumns && onToggleColumn);
  const hiddenToggleableCount = toggleableColumns
    ? toggleableColumns.filter((ci) => hiddenColumns.has(ci)).length
    : 0;

  return (
    <div className="relative flex items-center gap-4 pb-2.5">
      {visibleIndices.map((i) => {
        const col = columns[i];
        const isSorted = i === sortColumn;
        const isFirst = i === 0;
        const fixedWidth = isFirst ? firstColWidth : fixedWidths[i];
        const padRight = hasToggleMenu && i === lastVisibleIndex ? 'pr-28' : '';

        return (
          <button
            key={i}
            type="button"
            onClick={() => onSort(i)}
            className={`flex items-center gap-1 cursor-pointer text-left ${padRight}`}
            style={fixedWidth !== undefined ? { width: fixedWidth, flexShrink: 0 } : { flex: 1, minWidth: 0 }}
          >
            <span className={`text-fine font-semibold tracking-[1.2px] text-muted uppercase ${isFirst ? 'whitespace-nowrap' : 'truncate'}`}>
              {col}
            </span>
            {isSorted && (
              ascending
                ? <ChevronUp size={12} className="text-muted shrink-0" />
                : <ChevronDown size={12} className="text-muted shrink-0" />
            )}
          </button>
        );
      })}

      {hasToggleMenu && toggleableColumns && onToggleColumn && (
        <div className="absolute right-0 -top-1" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex items-center gap-1.5 rounded-md border border-white/10 bg-hover-bg px-2 py-1 text-xs font-medium text-dim hover:text-main hover:border-white/20 cursor-pointer transition-colors"
            title="Show / hide columns"
            aria-label="Show / hide columns"
          >
            <Columns3 size={14} />
            <span>Columns</span>
            {hiddenToggleableCount > 0 && (
              <span className="rounded bg-accent/20 px-1 py-0.5 text-[10px] font-semibold leading-none text-accent">
                +{hiddenToggleableCount}
              </span>
            )}
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-8 z-20 bg-card border border-white/15 rounded-md shadow-xl min-w-[200px] py-1"
            >
              {toggleableColumns.map((ci) => (
                <button
                  key={ci}
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={!hiddenColumns.has(ci)}
                  onClick={() => onToggleColumn(ci)}
                  className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-prominent hover:bg-hover-bg cursor-pointer text-left"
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
