export const PERIOD_MODES = ['mes', 'ano', 'periodo'] as const;
export type PeriodMode = (typeof PERIOD_MODES)[number];

export const GRANULARITIES = ['day', 'week', 'month', 'year'] as const;
export type Granularity = (typeof GRANULARITIES)[number];

/** Nomes dos filtros na URL: o endereco guarda a tela inteira e pode ser salvo ou enviado. */
export const FILTER_PARAMS = {
  mode: 'ver',
  month: 'mes',
  year: 'ano',
  start: 'de',
  end: 'ate',
  machine: 'moldadora',
  mixer: 'misturador',
  granularity: 'agrupar',
  component: 'componente',
  area: 'area',
  alarm: 'alarme',
  page: 'pagina',
} as const;
