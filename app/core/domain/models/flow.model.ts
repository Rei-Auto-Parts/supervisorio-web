import type { FlowLinkDto } from '../dtos/insights.dto';

export interface FlowNode {
  readonly name: string;
  readonly value: number;
  readonly x: number;
  readonly y: number;
  readonly height: number;
}

export interface FlowRibbon {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly value: number;
  readonly path: string;
  readonly labelX: number;
  readonly labelY: number;
  readonly thickness: number;
}

export interface FlowMapLayout {
  readonly source: FlowNode;
  readonly mixers: readonly FlowNode[];
  readonly machines: readonly FlowNode[];
  readonly ribbons: readonly FlowRibbon[];
}

interface FlowBox {
  readonly top: number;
  readonly height: number;
  /** Posicao horizontal da origem, dos misturadores e das moldadoras. */
  readonly columns: readonly [number, number, number];
  readonly nodeWidth: number;
  readonly gap: number;
}

const sum = (links: readonly FlowLinkDto[]): number =>
  links.reduce((total, link) => total + link.sandKg, 0);

function ribbonPath(x1: number, y1: number, x2: number, y2: number, thickness: number): string {
  const middle = (x1 + x2) / 2;
  return [
    `M${x1},${y1}`,
    `C${middle},${y1} ${middle},${y2} ${x2},${y2}`,
    `V${y2 + thickness}`,
    `C${middle},${y2 + thickness} ${middle},${y1 + thickness} ${x1},${y1 + thickness}`,
    'Z',
  ].join(' ');
}

/** Espessura proporcional ao peso, na mesma escala nas tres colunas. Nulo quando nao ha areia. */
export function layoutFlow(links: readonly FlowLinkDto[], box: FlowBox): FlowMapLayout | null {
  const total = sum(links);
  if (total <= 0) return null;
  const mixerNames = [...new Set(links.map((link) => link.mixer))];
  const machineNames = [...new Set(links.map((link) => link.machine))];
  const most = Math.max(mixerNames.length, machineNames.length);
  const scale = (box.height - box.gap * (most - 1)) / total;
  const [sourceX, mixerX, machineX] = box.columns;

  const stack = (names: readonly string[], x: number, key: 'mixer' | 'machine'): FlowNode[] => {
    const values = names.map((name) => sum(links.filter((link) => link[key] === name)));
    let y = box.top + (box.height - total * scale - box.gap * (names.length - 1)) / 2;
    return names.map((name, index) => {
      const value = values[index] ?? 0;
      const node = { name, value, x, y, height: value * scale };
      y += node.height + box.gap;
      return node;
    });
  };
  const mixers = stack(mixerNames, mixerX, 'mixer');
  const machines = stack(machineNames, machineX, 'machine');
  const source: FlowNode = {
    name: 'source',
    value: total,
    x: sourceX,
    y: box.top + (box.height - total * scale) / 2,
    height: total * scale,
  };

  const arrived = new Map(machines.map((node) => [node.name, node.y]));
  const ribbons: FlowRibbon[] = [];
  const add = (
    from: string,
    to: string,
    value: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ) => {
    const thickness = value * scale;
    ribbons.push({
      id: `${from}-${to}`,
      from,
      to,
      value,
      path: ribbonPath(x1, y1, x2, y2, thickness),
      labelX: (x1 + x2) / 2,
      labelY: (y1 + y2 + thickness) / 2,
      thickness,
    });
  };
  let left = source.y;
  for (const mixer of mixers) {
    add(source.name, mixer.name, mixer.value, sourceX + box.nodeWidth, left, mixerX, mixer.y);
    left += mixer.height;
    let leaving = mixer.y;
    for (const machine of machines) {
      const link = links.find((item) => item.mixer === mixer.name && item.machine === machine.name);
      if (link === undefined || link.sandKg <= 0) continue;
      const y2 = arrived.get(machine.name) ?? machine.y;
      add(mixer.name, machine.name, link.sandKg, mixerX + box.nodeWidth, leaving, machineX, y2);
      leaving += link.sandKg * scale;
      arrived.set(machine.name, y2 + link.sandKg * scale);
    }
  }
  return { source, mixers, machines, ribbons };
}
