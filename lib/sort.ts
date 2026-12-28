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

/** Orders "2004", "c. 2004" and "Varies" by year, with undated entries last. */
export function compareYears(a: string, b: string): number {
  const year = (s: string) => Number(s.match(/\d{4}/)?.[0] ?? 9999);
  return year(a) - year(b);
}
