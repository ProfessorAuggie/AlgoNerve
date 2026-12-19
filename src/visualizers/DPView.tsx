import type { DPPayload, Step } from '../algorithms/types'
import { Canvas, Move, Row } from './Pieces'

export function DPView({ step, id }: { step: Step, id: string }) {
  const { table, rows, cols, activeCell, dependsOn = [], result, weights } =
    step.payload as DPPayload
  const graph = id.startsWith('adjacency-')
  const list = id === 'adjacency-list'
  const single = table.length === 1
  const knapsack = id === 'knapsack-dp'
  const label = (i: number) => {
    if (list) return rows?.[i]?.split(' ')[0] ?? i
    if (knapsack && rows?.[i]) return rows[i].replace(/^Item \d+ \(w=(\d+), v=(\d+)\)$/, 'w=$1 v=$2')
    return rows?.[i] ?? i
  }
  const columns = Math.max(1, ...table.map(row => row.length))
  const gutter = single ? 0 : knapsack ? 126 : 48
  const pitch = Math.min(list ? 112 : 74, (598 - gutter) / columns)
  const height = Math.min(66, 292 / table.length)
  const viewWidth = Math.max(400, columns * pitch + gutter + 22)
  const viewHeight = single ? 240 : 400
  const left = (viewWidth + gutter - columns * pitch) / 2
  const top = (viewHeight - height * table.length) / 2
  return (
    <Canvas title={step.description} width={viewWidth} height={viewHeight}>
      <g transform={`translate(${left},${top})`}>
        {!list && cols?.map((name, j) => (
          <text key={j} x={(j + .5) * pitch} y={-17} fill={activeCell?.[1] === j ? 'var(--indigo-deep)' : 'currentColor'}
            fontSize={Math.min(20, pitch * 1.5 / name.length)}>{name}</text>
        ))}
        {table.map((row, i) => (
          <g key={i}>
            {!single && <text x={-14} y={(i + .5) * height} dy=".35em" fontSize={knapsack ? 18 : 20}
              textAnchor="end" fill={activeCell?.[0] === i ? 'var(--indigo-deep)' : 'currentColor'}>{label(i)}</text>}
            {!row.length && <text x={pitch / 2} y={(i + .5) * height} dy=".35em" fill="var(--ink-3)">∅</text>}
            {row.map((value, j) => {
              const active = activeCell?.[0] === i && activeCell?.[1] === j
              const dep = dependsOn.some(([r, c]) => r === i && c === j)
              const pending = !list && value === -1
              const text = list ? label(value) + (weights ? ` (${weights[i][j]})` : '') :
                pending ? '–' : Number.isFinite(value) ? String(value) : '∞'
              const raised = active ? 7 : 3
              const w = pitch - 6
              const h = height - 8
              return (
                <Move key={j} x={j * pitch + 3} y={i * height + 6 - raised} tone={active ? 'hot' : dep ? 'filled' : pending ? 'dim' : ''}>
                  <rect width={w} height={h + raised} fill="var(--shade)" rx={5} className="outline" />
                  <rect width={w} height={h} fill="var(--face)" rx={5} className="outline" />
                  <text x={w / 2} y={h / 2} dy=".35em" fill="var(--letter)"
                    fontSize={Math.min(h * .7, 23, w * 1.38 / text.length)}>{text}</text>
                </Move>
              )
            })}
          </g>
        ))}
      </g>
      {result != null && <Row name={graph ? 'Edges' : 'Result'} y={viewHeight - 26} width={viewWidth} values={[result]} />}
      {result == null && dependsOn.length > 0 && <g transform={`translate(${viewWidth / 2},${viewHeight - 26})`}>
        <rect className="filled" x={-126} y={-8} width={16} height={16} rx={3} fill="var(--face)" stroke="currentColor" />
        <text x={10} dy=".35em" className="caption">Values used in this step</text>
      </g>}
      {list && <text x={viewWidth / 2} y={30} className="caption">Neighbors and edge weights</text>}
    </Canvas>
  )
}
