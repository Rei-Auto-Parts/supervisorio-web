export interface OptionsDto {
  readonly firstDate: string | null;
  readonly lastDate: string | null;
  readonly machines: ReadonlyArray<{ readonly name: string; readonly active: boolean }>;
  readonly mixers: readonly string[];
}
