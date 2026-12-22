import type { ComponentDosingDto, DosingSummaryDto } from '../../../core/domain/dtos/dosing.dto';
import { EMPTY, formatNumber, formatSigned } from '../../../core/domain/models/format.model';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

const COLUMNS: readonly TextKey[] = [
  'colTarget',
  'colActual',
  'colDeviation',
  'colPrevious',
  'colSpread',
  'colExcess',
  'colTotal',
  'colCompared',
];

function cells(item: ComponentDosingDto, before: ComponentDosingDto | undefined): string[] {
  const digits = item.averageTarget !== null && item.averageTarget >= 100 ? 1 : 2;
  const unit = (text: string): string =>
    text === EMPTY || item.unit === '' ? text : `${text} ${item.unit}`;
  const spread =
    item.lowDeviationPct === null
      ? EMPTY
      : `${formatSigned(item.lowDeviationPct)} ${t('spreadTo')} ${formatSigned(item.highDeviationPct)}`;
  return [
    unit(formatNumber(item.averageTarget, digits)),
    unit(formatNumber(item.averageActual, digits)),
    formatSigned(item.deviationPct),
    formatSigned(before?.deviationPct ?? null),
    spread,
    unit(formatSigned(item.excess, 0, '')),
    unit(formatNumber(item.total)),
    formatNumber(item.comparedBatches),
  ];
}

export function DosingTable({ summary }: { readonly summary: DosingSummaryDto }) {
  const ignored = summary.current.reduce((sum, item) => sum + item.ignoredReadings, 0);
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('colComponent')}</TableHead>
            {COLUMNS.map((key) => (
              <TableHead key={key} className="text-right">
                {t(key)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {summary.current.map((item) => (
            <TableRow key={item.component}>
              <TableCell className="font-semibold">{item.name}</TableCell>
              {cells(
                item,
                summary.previous.find((before) => before.component === item.component),
              ).map((text, index) => (
                <TableCell key={COLUMNS[index]} className="text-right tabular-nums">
                  {text}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {ignored > 0 && (
        <p className="text-muted-foreground text-sm">
          {t('ignoredReadings')} {formatNumber(ignored)}
        </p>
      )}
    </>
  );
}
