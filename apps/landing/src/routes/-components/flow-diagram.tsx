import type { FlowEdge, FlowNode, FlowStep } from './flow-steps';

const nodes: Record<FlowNode, { x: number; y: number; label: string }> = {
  print: { x: 20, y: 24, label: 'Printed photo' },
  chip: { x: 228, y: 24, label: 'Chip photo' },
  live: { x: 124, y: 168, label: 'Live face' },
};

const edges: Record<
  FlowEdge,
  { d: string; label: string; x: number; y: number; dashed?: boolean }
> = {
  'print-chip': { d: 'M92 60 H228', label: 'Photo swap', x: 160, y: 50 },
  'chip-live': { d: 'M264 124 L184 168', label: 'Impostor', x: 262, y: 160 },
  'print-live': {
    d: 'M56 124 L136 168',
    label: 'Fallback only',
    x: 54,
    y: 160,
    dashed: true,
  },
};

function stateClass(active: boolean) {
  return active ? 'text-primary' : 'text-muted-foreground/40';
}

export function FlowDiagram({ id, step }: { id: string; step: FlowStep }) {
  return (
    <svg
      aria-labelledby={id}
      className="w-full"
      role="img"
      viewBox="0 0 320 262"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={id}>
        {`Comparison map: ${step.title}. Highlighted: ${step.nodes.map((n) => nodes[n].label).join(', ')}.`}
      </title>
      {(Object.keys(edges) as FlowEdge[]).map((key) => {
        const edge = edges[key];
        const active = step.edges.includes(key);
        return (
          <g className={stateClass(active)} key={key}>
            <path
              d={edge.d}
              stroke="currentColor"
              strokeDasharray={edge.dashed ? '5 5' : undefined}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <text
              className={active ? 'fill-foreground' : 'fill-muted-foreground'}
              fontSize="11"
              textAnchor="middle"
              x={edge.x}
              y={edge.y}
            >
              {edge.label}
            </text>
          </g>
        );
      })}
      {(Object.keys(nodes) as FlowNode[]).map((key) => {
        const node = nodes[key];
        const active = step.nodes.includes(key);
        return (
          <g className={stateClass(active)} key={key}>
            <rect
              className="fill-card"
              height="72"
              rx="10"
              stroke="currentColor"
              strokeWidth={active ? 2.5 : 1.5}
              width="72"
              x={node.x}
              y={node.y}
            />
            <circle
              cx={node.x + 36}
              cy={node.y + 30}
              fill="currentColor"
              opacity="0.5"
              r="11"
            />
            <path
              d={`M${node.x + 16} ${node.y + 62} q20 -20 40 0`}
              fill="currentColor"
              opacity="0.5"
            />
            <text
              className={active ? 'fill-foreground' : 'fill-muted-foreground'}
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
              x={node.x + 36}
              y={node.y + 90}
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
