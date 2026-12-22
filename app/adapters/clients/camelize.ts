type CamelKey<K> = K extends `${infer Head}_${infer Tail}`
  ? `${Head}${Capitalize<CamelKey<Tail>>}`
  : K;

export type Camelize<T> =
  T extends ReadonlyArray<infer Item>
    ? Camelize<Item>[]
    : T extends object
      ? { [K in keyof T as CamelKey<K>]: Camelize<T[K]> }
      : T;

/** Troca `snake_case` da API por `camelCase`, com o tipo acompanhando. */
export function camelize<T>(value: T): Camelize<T> {
  if (Array.isArray(value)) return value.map((item: unknown) => camelize(item)) as Camelize<T>;
  if (value === null || typeof value !== 'object') return value as Camelize<T>;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase()),
      camelize(item as unknown),
    ]),
  ) as Camelize<T>;
}
