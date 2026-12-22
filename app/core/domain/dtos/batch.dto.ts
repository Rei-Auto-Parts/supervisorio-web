export interface BatchDto {
  readonly sourceId: number | null;
  readonly mixer: string;
  readonly machine: string | null;
  readonly recipe: string | null;
  readonly startedAt: string | null;
  readonly sandActual: number | null;
  readonly sandTarget: number | null;
  readonly bentoniteActual: number | null;
  readonly bentoniteTarget: number | null;
  readonly importedBentoniteActual: number | null;
  readonly importedBentoniteTarget: number | null;
  readonly coalActual: number | null;
  readonly coalTarget: number | null;
  readonly dextrinActual: number | null;
  readonly dextrinTarget: number | null;
  readonly waterActual: number | null;
  readonly waterTarget: number | null;
}

export interface BatchesPageDto {
  readonly items: readonly BatchDto[];
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
}
