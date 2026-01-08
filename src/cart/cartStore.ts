import { useSyncExternalStore } from 'react';
import type { CartLine } from '@larder/api-client';

let lines: CartLine[] = [];
const listeners = new Set<() => void>();

export const cart = {
  get: () => lines,
  set(next: CartLine[]) {
    lines = next;
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export const useCart = () => useSyncExternalStore(cart.subscribe, cart.get);
