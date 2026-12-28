'use client';

import { useState, useCallback } from 'react';

export interface SortState {
  column: number;
  ascending: boolean;
}

export function useSortableTable(initialColumn = 0, initialAscending = true) {
  const [sort, setSort] = useState<SortState>({
    column: initialColumn,
    ascending: initialAscending,
  });

  const onSort = useCallback((col: number) => {
    setSort((prev) =>
      prev.column === col
        ? { column: col, ascending: !prev.ascending }
        : { column: col, ascending: true }
    );
  }, []);

  return { sort, onSort };
}

/** Orders "2004", "c. 2004" and "Varies" by year, keeping undated entries last. */
export function compareYears(a: string, b: string, ascending = true): number {
  const yearA = a.match(/\d{4}/)?.[0];
  const yearB = b.match(/\d{4}/)?.[0];
  if (!yearA && !yearB) return 0;
  if (!yearA) return 1;
  if (!yearB) return -1;
  const cmp = Number(yearA) - Number(yearB);
  return ascending ? cmp : -cmp;
}
