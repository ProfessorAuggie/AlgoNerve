import type { BacktrackingPayload, Step } from '../algorithms/types'
import { Canvas, Row } from './Pieces'

function Crown() {
  return (
    <g stroke="var(--letter)" fill="var(--letter)" strokeWidth="2">
      <path d="M-12 9 -18 -11 -6 -2 0 -15 6 -2 18 -11 12 9Z" />
      <circle cx="-18" cy="-11" r="2" /><circle cx="18" cy="-11" r="2" /><circle cy="-15" r="2" />
      <path d="M-12 15H12" strokeWidth="4" />
    </g>
  )
}

function MazeTile({ selected, value, end }: { selected: boolean, value: number, end: boolean }) {
  if (selected && value !== 1 && value !== 4) {
    return <g fill="#291e1b">
      <circle r={12} cy={2} /><circle r={5} cx={10} cy={-8} /><circle r={5} cx={-10} cy={-8} />
      <circle r={2} cy={2} cx={-4} fill="#fff" /><circle r={2} cy={2} cx={4} fill="#fff" />
      <circle r={2} cy={9} fill="#fdac97" />
    </g>
  }
  if (end) return <g stroke="currentColor" strokeWidth="2">
    <path d="M-16 12V1L10 -13 16 -6V12Z" fill="#ed9a64" />
    <circle cx={6} cy={2} r={3} fill="none" /><circle cx={-6} cy={5} r={2} fill="none" />
  </g>
  if (value === 3) return <circle r="6" fill="var(--coral-deep)" />
  if (value === 4 || selected) return <path d="M-9 -9 9 9 M9 -9 -9 9" stroke="var(--letter)" strokeWidth="4" />
}

export function ChessboardView({ step, id }: { step: Step, id: string }) {
  const { grid, row, col, initialGrid, conflictCell, solutionsCount, currentQueens } = step.payload as BacktrackingPayload
  const queens = id === 'n-queens'
  const maze = id === 'rat-in-a-maze'
  const size = grid.length
  const edge = queens ? 300 : 344
  const pitch = edge / size
  const origin = queens ? 0 : 1
  const outside = maze && row != null && col != null && grid[row]?.[col] == null
  return (
    <Canvas title={step.description} width={450} height={440}>
      <g transform={`translate(${237 - edge / 2},48)`}>
        <path d={`M0 0v${edge}h${edge}l-9 10h${-edge}v${-edge}Z`} fill="var(--shade)" className="outline" />
        <path d={`M0 0v${edge}h${edge}l-9 10h${-edge}v${-edge}Z`} fill="var(--hatch)" className="outline" />
        {grid.map((cells, r) => (
          <g key={r}>
            <text x={-27} y={(r + .5) * pitch} dy=".35em" fontSize={18}>{r + origin}</text>
            <text x={(r + .5) * pitch} y={-15} fontSize={18}>{r + origin}</text>
            {cells.map((value, c) => {
              const active = r === row && c === col
              const clash = conflictCell?.[0] === r && conflictCell?.[1] === c
              const wall = maze && value === 1
              const isDark = queens && (r + c) % 2 === 1
              const tone = active ? 'hot' : wall || clash ? 'filled' :
                (queens && col === c) || (maze && value === 3) ? 'tinted' : ''
              return (
                <g key={c} className={tone} transform={`translate(${c * pitch},${r * pitch})`}>
                  <rect width={pitch} height={pitch} fill={isDark && !tone ? 'var(--paper-sunk-strong)' : 'var(--face)'}
                    stroke="currentColor" strokeWidth={initialGrid ? 1 : 1.8} />
                  {wall && <rect width={pitch} height={pitch} fill="var(--hatch)" />}
                  <g transform={`translate(${pitch / 2},${pitch / 2}) scale(${pitch / 62})`}>
                    {queens && value === 1 && <Crown />}
                    {queens && value === 2 && <circle fill="none" stroke="var(--letter)" strokeWidth="3" r="12" />}
                    {queens && active && step.action === 'conflict' &&
                      <path d="M-9 -9 9 9 M9 -9 -9 9" stroke="var(--letter)" strokeWidth="4" />}
                    {maze && <MazeTile selected={active} value={value} end={r === size - 1 && c === size - 1} />}
                    {initialGrid && value !== 0 &&
                      <text fontSize={35} dy=".35em" fill={active || clash ? 'var(--letter)' :
                        initialGrid[r][c] ? 'var(--ink-3)' : 'var(--ink)'}>{value}</text>}
                  </g>
                </g>
              )
            })}
          </g>
        ))}
        <rect width={edge} height={edge} fill="none" className="outline" />
        {initialGrid && [3, 6].map(j => <path key={j} stroke="currentColor" strokeWidth={3}
          d={`M${j * pitch} 0v${edge} M0 ${j * pitch}h${edge}`} />)}
        {queens && step.action === 'conflict' && row != null && col != null && currentQueens?.map(([r, c]) =>
          r === row || Math.abs(row - r) === Math.abs(col - c) ?
            <line key={c} x1={(c + .5) * pitch} y1={(r + .5) * pitch}
              x2={(col + .5) * pitch} y2={(row + .5) * pitch}
              stroke="var(--coral-deep)" strokeDasharray="5 5" strokeWidth="3" /> : null)}
      </g>
      {queens && <Row width={450} y={401} name="Solutions" values={[solutionsCount ?? 0]} />}
      {outside && <text x={225} y={425} className="caption">Outside the maze</text>}
    </Canvas>
  )
}
