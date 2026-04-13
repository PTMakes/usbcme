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
