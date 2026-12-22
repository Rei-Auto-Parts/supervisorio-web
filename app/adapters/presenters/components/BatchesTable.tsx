import type { BatchDto } from '../../../core/domain/dtos/batch.dto';
import { EMPTY, formatMoment, formatNumber } from '../../../core/domain/models/format.model';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

interface WeightColumn {
  readonly key: TextKey;
  readonly read: (batch: BatchDto) => readonly [number | null, number | null];
}

const TEXT_COLUMNS: readonly TextKey[] = ['colStart', 'colMixer', 'colMachine', 'colRecipe'];
const WEIGHT_COLUMNS: readonly WeightColumn[] = [
  { key: 'sand', read: (batch) => [batch.sandActual, batch.sandTarget] },
  { key: 'bentonite', read: (batch) => [batch.bentoniteActual, batch.bentoniteTarget] },
  {
    key: 'importedBentonite',
    read: (batch) => [batch.importedBentoniteActual, batch.importedBentoniteTarget],
  },
  { key: 'coal', read: (batch) => [batch.coalActual, batch.coalTarget] },
  { key: 'dextrin', read: (batch) => [batch.dextrinActual, batch.dextrinTarget] },
  { key: 'water', read: (batch) => [batch.waterActual, batch.waterTarget] },
];

export function BatchesTable({ items }: { readonly items: readonly BatchDto[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {TEXT_COLUMNS.map((key) => (
            <TableHead key={key}>{t(key)}</TableHead>
          ))}
          {WEIGHT_COLUMNS.map(({ key }) => (
            <TableHead key={key} className="text-right">
              {t(key)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((batch) => (
          <TableRow key={`${batch.mixer}-${batch.sourceId}-${batch.startedAt}`}>
            <TableCell className="font-semibold tabular-nums">
              {formatMoment(batch.startedAt, true)}
            </TableCell>
            <TableCell>{batch.mixer}</TableCell>
            <TableCell>{batch.machine ?? EMPTY}</TableCell>
            <TableCell>{batch.recipe ?? EMPTY}</TableCell>
            {WEIGHT_COLUMNS.map(({ key, read }) => {
              const [actual, target] = read(batch);
              return (
                <TableCell key={key} className="text-right tabular-nums">
                  <span className="font-semibold">{formatNumber(actual, 1)}</span>
                  <span className="text-muted-foreground"> / {formatNumber(target, 1)}</span>
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
