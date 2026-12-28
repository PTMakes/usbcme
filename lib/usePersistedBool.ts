'use client';

import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Map<string, Set<() => void>>();
const memoryStore = new Map<string, boolean>();

function notify(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

function subscribe(key: string, onStoreChange: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(onStoreChange);

  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === key) {
      memoryStore.delete(key);
      onStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);

  return () => {
    set?.delete(onStoreChange);
    if (set?.size === 0) listeners.delete(key);
    window.removeEventListener('storage', onStorage);
  };
}

function readBool(key: string, fallback: boolean): boolean {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Fall back to in-memory store when localStorage is unavailable.
  }
  return memoryStore.has(key) ? memoryStore.get(key)! : fallback;
}

export function slugifyKey(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Boolean state persisted in localStorage without SSR hydration mismatches.
 * Falls back to in-memory state if storage is disabled, and syncs across tabs.
 */
export function usePersistedBool(key: string, defaultValue: boolean): [boolean, () => void] {
  const value = useSyncExternalStore(
    useCallback((onStoreChange) => subscribe(key, onStoreChange), [key]),
    () => readBool(key, defaultValue),
    () => defaultValue,
  );

  const toggle = useCallback(() => {
    const next = !readBool(key, defaultValue);
    memoryStore.set(key, next);
    try {
      window.localStorage.setItem(key, String(next));
    } catch {
      // Ignore storage write errors; memoryStore keeps toggle working in-session.
    }
    notify(key);
  }, [key, defaultValue]);

  return [value, toggle];
}
