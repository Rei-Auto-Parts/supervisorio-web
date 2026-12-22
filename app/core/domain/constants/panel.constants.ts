/** O sincronizador roda a cada 10 minutos; o painel confere a cada 5. */
export const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export const BATCHES_PAGE_SIZE = 50;

export const DEFAULT_COMPONENT = 'sand';

/** Cor segue a moldadora, nunca a posicao na lista. Uma moldadora nova cai na cor neutra. */
export const MACHINE_COLORS: Readonly<Record<string, string>> = {
  'FBO-XII': 'var(--machine-a)',
  VICK: 'var(--machine-b)',
};
export const FAULT_COLOR = 'var(--fault)';
export const WARNING_COLOR = 'var(--warning)';
export const NEUTRAL_COLOR = 'var(--series-neutral)';
