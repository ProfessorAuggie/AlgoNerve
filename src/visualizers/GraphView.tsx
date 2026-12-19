import type { GraphPayload, Step } from '../algorithms/types'
import { Canvas, Move, Row } from './Pieces'
import type { Tone } from './Pieces'

export function Vertex({ text, radius = 30, active, badge, color }: {
  text: string, radius?: number, active?: boolean, badge?: number, color?: 'RED' | 'BLACK'
}) {
  // Red-black tree colors carry information independent of the current theme.
  const face = color === 'RED' ? '#bb263e' : color === 'BLACK' ? '#15171e' : 'var(--face)'
  // A thin hatched rim keeps the label on the face of the node.
  return (
    <>
      <g className="outline">
        <circle cy={6} r={radius} fill="var(--shade)" />
        <circle cy={6} r={radius} fill="var(--hatch)" />
        <circle r={radius} fill={face} />
        {active && <circle r={radius + 5} fill="none" stroke="var(--indigo)" />}
      </g>
      <text fill={color ? 'white' : 'var(--letter)'} dy=".35em" fontSize={Math.min(radius * .9, radius * 2.6 / text.length)}>{text}</text>
      {badge !== undefined && (
        <g transform={`translate(0,${radius + 9})`}>
          <rect x={-19} y={-12} width={38} height={25} rx="6" fill="var(--paper-raised)" className="outline" />
          <text dy=".35em" fontSize="18">{Number.isFinite(badge) ? badge : '∞'}</text>
        </g>
      )}
    </>
  )
}

// Fixed coordinates keep the same vertex in the same place for an entire run.
function point(index: number, count: number, chain: boolean) {
  if (chain) return { x: 70 + index * 480 / (count - 1), y: 178 - index * 16 }
  if (count === 6) {
    const [x, y] = [[68, 147], [218, 56], [218, 226], [402, 56], [402, 226], [552, 147]][index]
    return { x, y }
  }
  const angle = 2 * Math.PI * index / count - Math.PI / 2
  return { x: 310 + 210 * Math.cos(angle), y: 148 + 96 * Math.sin(angle) }
}

export function GraphView({ step, id }: { step: Step, id: string }) {
  const { graph, visited, queue, stack, current, distances, previous, path, mstEdges, checking } =
    step.payload as GraphPayload
  const chain = graph.nodes.length === 5 && graph.edges.length === 4
  const nodes = graph.nodes.map(({ id }, i) => ({ id, ...point(i, graph.nodes.length, chain) }))
  const directed = graph.directed
  const topological = id === 'topological-sort'
  const showWeights = graph.weighted && !topological
  const name = topological ? 'In-degree' : id === 'prim' ? 'Key' : 'Distance'
  const pending = stack ?? queue
  const total = (mstEdges ?? []).reduce((sum, edge) => sum + (edge.weight ?? 1), 0)
  const frontierName = stack ? 'Stack' : id === 'a-star' ? 'Open set' : 'Queue'
  const trace = path ?? visited
  return (
    <Canvas title={step.description}>
      {graph.edges.map(({ source, target, weight }, i) => {
        const from = nodes.find(n => n.id === source)
        const to = nodes.find(n => n.id === target)
        if (!from || !to) return null
        const connects = (a?: string, b?: string) => a === source && b === target || (!directed && b === source && a === target)
        const chosen = mstEdges?.some(e => connects(e.source, e.target)) ||
          (!topological && path?.some((a, j) => connects(a, path[j+1])))
        const focus = checking && connects(...checking)
        const route = !path && previous && (previous[target] === source || previous[source] === target)
        const dx = to.x - from.x
        const dy = to.y - from.y
        const offset = 38 / Math.hypot(dx, dy)
        const x = (from.x + to.x) / 2
        const y = (from.y + to.y) / 2
        return (
          <g key={i}>
            <line x1={from.x} y1={from.y} x2={to.x - dx * offset} y2={to.y - dy * offset}
              markerEnd={directed ? 'var(--tip)' : undefined}
              stroke={focus || chosen || route ? 'var(--indigo-deep)' : 'currentColor'} strokeWidth={chosen ? 6 : focus || route ? 4 : 2.3}
              strokeDasharray={focus ? '6 6' : undefined} />
            {showWeights && weight !== undefined && <g transform={`translate(${x},${y})`}>
              <circle r="16" fill={focus || chosen ? 'var(--indigo-200)' : 'var(--paper-raised)'} />
              <text dy=".35em" fontSize="18">{weight}</text>
            </g>}
          </g>
        )
      })}
      {nodes.map(({ id, x, y }) => {
        const focus = current === id
        const tone: Tone = focus ? 'hot' : pending?.includes(id) ? 'tinted' : visited.includes(id) ? 'filled' : ''
        return (
          <Move key={id} x={x} y={y} tone={tone}>
            <Vertex text={id} active={focus} badge={distances?.[id]} />
          </Move>
        )
      })}
      {distances && <text x="24" y="32" textAnchor="start" className="caption">{name}</text>}
      {pending && <Row y={320} name={frontierName} values={pending} />}
      {mstEdges ? <Row y={352} name="Total weight" values={[total]} /> :
        <Row y={pending ? 369 : 352} name={topological ? 'Order' : path ? 'Path' : 'Visited'} values={trace} />}
    </Canvas>
  )
}
