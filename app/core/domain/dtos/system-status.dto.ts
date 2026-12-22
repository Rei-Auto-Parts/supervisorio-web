export interface HealthDto {
  readonly api: 'up';
  readonly database: 'up' | 'down';
}

export interface SyncStatusDto {
  readonly state: 'ok' | 'delayed' | 'unknown';
  readonly lastSuccessAt: string | null;
  readonly tables: ReadonlyArray<{
    readonly table: string;
    readonly lastSuccessAt: string | null;
    readonly minutesSinceSuccess: number | null;
    readonly hasError: boolean;
  }>;
}
