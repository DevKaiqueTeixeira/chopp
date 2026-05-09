"use client";

import { useSyncExternalStore } from "react";

type SetValue<T> = T | ((current: T) => T);

const STORAGE_EVENT = "chopperia:local-storage-change";
const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const subscribe = (onStoreChange: () => void) => {
    if (typeof window === "undefined") {
      return () => {};
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === key) {
        onStoreChange();
      }
    };

    const onCustom = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail === key) {
        onStoreChange();
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener(STORAGE_EVENT, onCustom);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(STORAGE_EVENT, onCustom);
    };
  };

  const getSnapshot = () => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    const raw = window.localStorage.getItem(key);
    const cached = snapshotCache.get(key);

    if (cached && cached.raw === raw) {
      return cached.parsed as T;
    }

    if (raw === null) {
      snapshotCache.set(key, { raw, parsed: initialValue });
      return initialValue;
    }

    try {
      const parsed = JSON.parse(raw) as T;
      snapshotCache.set(key, { raw, parsed });
      return parsed;
    } catch {
      snapshotCache.set(key, { raw: null, parsed: initialValue });
      return initialValue;
    }
  };

  const value = useSyncExternalStore(subscribe, getSnapshot, () => initialValue);

  const setValue = (nextValue: SetValue<T>) => {
    if (typeof window === "undefined") {
      return;
    }

    const resolved = typeof nextValue === "function" ? (nextValue as (current: T) => T)(value) : nextValue;
    const raw = JSON.stringify(resolved);

    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, parsed: resolved });
    window.dispatchEvent(new CustomEvent<string>(STORAGE_EVENT, { detail: key }));
  };

  const isLoaded = true;

  return { value, setValue, isLoaded };
};
