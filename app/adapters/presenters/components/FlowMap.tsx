import type { MachineTotalsDto } from '../../../core/domain/dtos/consumption.dto';
import type { FlowLinkDto } from '../../../core/domain/dtos/insights.dto';
import { sandPerMold } from '../../../core/domain/models/consumption.model';
import { layoutFlow } from '../../../core/domain/models/flow.model';
import { formatNumber } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { useElementWidth } from '../hooks/useElementWidth';

interface FlowMapProps {
  readonly links: readonly FlowLinkDto[];
  readonly machines: readonly MachineTotalsDto[];
}

const HEIGHT = 380;
const MIN_WIDTH = 860;
const NODE = 12;
const END_LABEL = 238;
/** Faixa mais fina que isto nao comporta o peso escrito dentro. */
const LABEL_THICKNESS = 20;
const RIBBON: Readonly<Record<string, string>> = { 'FBO-XII': '#82dcff', VICK: '#0aa5df' };

const tons = (kg: number): string => `${formatNumber(kg / 1000)} ${t('unitTon')}`;

/** O caminho da areia: origem, misturadores e moldadoras, com os moldes na ponta. */
export function FlowMap({ links, machines }: FlowMapProps) {
  const [ref, available] = useElementWidth();
  const width = Math.max(available, MIN_WIDTH);
  const end = width - END_LABEL;
  const flow = layoutFlow(links, {
    top: 34,
    height: HEIGHT - 50,
    columns: [0, end * 0.44, end - NODE],
    nodeWidth: NODE,
    gap: 34,
  });
  return (
    <section aria-label={t('flowTitle')} className="bg-flow rounded-xl p-4 text-white sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-xl font-bold tracking-tight">{t('flowTitle')}</h2>
        <p className="text-sm text-white/80">{t('flowHint')}</p>
      </div>
      <div
        ref={ref}
        className="overflow-x-auto"
        tabIndex={0}
        role="group"
        aria-label={t('flowTitle')}
      >
        {flow === null ? (
          <p className="py-16 text-center">{t('emptyPeriod')}</p>
        ) : (
          <svg width={width} height={HEIGHT} className="block">
            {flow.ribbons.map((ribbon) => (
              <path
                key={ribbon.id}
                d={ribbon.path}
                fill={RIBBON[ribbon.to] ?? '#ffffff'}
                opacity={RIBBON[ribbon.to] === undefined ? 0.22 : 0.88}
              />
            ))}
            {[flow.source, ...flow.mixers, ...flow.machines].map((node) => (
              <rect
                key={node.name}
                x={node.x}
                y={node.y}
                width={NODE}
                height={node.height}
                rx={3}
                fill="#ffffff"
              />
            ))}
            {flow.ribbons
              .filter((ribbon) => ribbon.from !== 'source' && ribbon.thickness >= LABEL_THICKNESS)
              .map((ribbon) => (
                <text
                  key={ribbon.id}
                  x={flow.mixers[0] === undefined ? 0 : flow.mixers[0].x + NODE + 14}
                  y={ribbonStart(flow, ribbon.id) + 5}
                  fill="#001a4d"
                  fontSize={14}
                  fontWeight={700}
                >
                  {tons(ribbon.value)}
                </text>
              ))}
            <text x={24} y={flow.source.y + Math.min(52, flow.source.height * 0.2)} fill="#ffffff">
              <tspan fontSize={16} fontWeight={600}>
                {t('flowSource')}
              </tspan>
              <tspan x={24} dy={36} fontSize={34} fontWeight={700}>
                {tons(flow.source.value)}
              </tspan>
            </text>
            {flow.mixers.map((node) => (
              <text
                key={node.name}
                x={node.x - 14}
                y={node.y + node.height / 2 - 2}
                textAnchor="end"
                fill="#ffffff"
              >
                <tspan fontSize={16} fontWeight={700}>
                  {node.name}
                </tspan>
                <tspan x={node.x - 14} dy={22} fontSize={16}>
                  {tons(node.value)}
                </tspan>
              </text>
            ))}
            {flow.machines.map((node) => {
              const totals = machines.find((item) => item.machine === node.name);
              const each = sandPerMold(totals);
              const x = node.x + NODE + 16;
              return (
                <text key={node.name} x={x} y={node.y + node.height / 2 - 34} fill="#ffffff">
                  <tspan fontSize={16} fontWeight={700}>
                    {node.name}
                  </tspan>
                  <tspan x={x} dy={32} fontSize={30} fontWeight={700}>
                    {formatNumber(totals?.molds ?? 0)}
                  </tspan>
                  <tspan fontSize={15}> {t('moldsUnit')}</tspan>
                  <tspan x={x} dy={24} fontSize={15}>
                    {tons(node.value)}
                    {each !== null && `, ${formatNumber(each, 0)} ${t('unitKg')} ${t('perMold')}`}
                  </tspan>
                </text>
              );
            })}
          </svg>
        )}
      </div>
    </section>
  );
}

/** Centro da faixa na saida do misturador, onde o peso fica escrito. */
function ribbonStart(flow: NonNullable<ReturnType<typeof layoutFlow>>, id: string): number {
  for (const mixer of flow.mixers) {
    let y = mixer.y;
    for (const ribbon of flow.ribbons.filter((item) => item.from === mixer.name)) {
      if (ribbon.id === id) return y + ribbon.thickness / 2;
      y += ribbon.thickness;
    }
  }
  return 0;
}
