import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

/** O jsdom nao mede layout: todo elemento observado tem 1200 px. */
class FixedResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe(target: Element): void {
    const entry = { target, contentRect: { width: 1200, height: 320 } } as ResizeObserverEntry;
    this.callback([entry], this as unknown as ResizeObserver);
  }
  unobserve(): void {}
  disconnect(): void {}
}
globalThis.ResizeObserver = FixedResizeObserver as unknown as typeof ResizeObserver;

afterEach(() => {
  cleanup();
  // O armazenamento do jsdom dura o arquivo todo: a escolha de tema de um teste nao pode vazar.
  if (typeof localStorage !== 'undefined') localStorage.clear();
});
