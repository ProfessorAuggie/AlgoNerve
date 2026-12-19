import type { SortingPayload, Step } from '../algorithms/types'
import { useAlgorithmStore } from '../store/algorithmStore'
import { Block, Canvas, LabelBox, Move } from './Pieces'
import type { Tone } from './Pieces'

const slope = .21
const base = (x: number) => 279 - (x - 310) * slope

export function SortingView({ step, searching, fenwick }: {
  step: Step, searching?: boolean, fenwick?: boolean
}) {
  const target = useAlgorithmStore(state => state.recursionN)
  const targetLabel = `Target  ${target}`
  const { array, comparing = [], swapping = [], sorted = [], pivot, left, right, mid } = step.payload as SortingPayload
  const count = array.length
  const gap = Math.min(82, 516 / count)
  const width = gap * .78
  const depth = Math.min(width, 47)
  const max = Math.max(...array, 1)
  const start = 310 - count * gap / 2
  const pivotIndex = pivot == null ? undefined : step.action === 'partition-end' ? swapping[0] : right
  const working = swapping.length ? swapping : comparing
  const identities = new Map<number, number>()
  const bars = array.map((value, i) => {
    // Track equal values independently, so a swap moves the bars themselves.
    const occurrence = identities.get(value) ?? 0
    identities.set(value, occurrence + 1)
    const key = `${value}-${occurrence}`
    const x = start + gap * (i + .5) - (width - depth) / 2
    const y = base(x)
    const height = 34 + Math.max(0, value) * 95 / max
    const offRange = (fenwick && i === 0) || i < (left ?? 0) || i > (right ?? count - 1)
    const match = searching && sorted.includes(i)
    const isActive = working.includes(i) || i === pivotIndex || match || (i === mid && !working.length)
    const tone: Tone = isActive ? 'hot' : sorted.includes(i) ? 'filled' : offRange ? 'dim' : ''
    const role = i === pivotIndex ? 'pivot' : match ? 'found' : i === mid ? 'mid'
      : i === left && i === right ? 'L=R' : i === left ? 'L' : i === right ? 'R' : ''
    return { value, key, i, x, y, height, role, tone, top: y - height - depth * .32 - width * slope }
  })
  const targets = (comparing.length === 1 && pivotIndex != null ? [comparing[0], pivotIndex] : working)
    .filter((n, index, all) => bars[n] && all.indexOf(n) === index).sort((a, b) => a - b)
  const [a, b] = targets.map(index => bars[index])
  const pair = targets.length === 2 && !searching
  const shift = step.action === 'shift'
  const verb = shift ? 'Shift' : swapping.length ? 'Swap' : 'Compare'
  const span = count * gap + 24
  const edge = start - 12 + (depth + 12) * .5
  // Route above even the tallest intervening bar so the pointer never hides a value.
  const bend = pair ? Math.min(...bars.map(bar => bar.top)) - 30 : 0
  const radius = pair ? Math.min(20, (b.x - a.x) / 2) : 0
  return (
    <Canvas title={`${array.join(', ')}. ${step.description}`}>
      <g transform={`translate(${edge},${base(edge) + 21})`}>
        <Block width={span} depth={depth + 12} height={11} slope={slope} />
      </g>
      {bars.slice().reverse().map(({ key, i, x, y, value, height, tone }) => (
        <Move key={key} x={x} y={y} tone={tone}>
          <title>{`Index ${i} · Value ${value}`}</title>
          <Block width={width} depth={depth} height={height} slope={slope} value={value} />
        </Move>
      ))}
      {bars.map(({ x, y, role, i, tone }) => (
        <g key={i} transform={`translate(${x + width / 2},${y + 40 - width * slope / 2})`}>
          <text fontSize="17" fill={tone === 'hot' ? 'var(--indigo-deep)' : 'var(--ink-2)'}>{i}</text>
          {role && <text className="caption" y={24} fill="var(--ink)">{role}</text>}
        </g>
      ))}
      {pair && (
        <g key={`${verb}-${a.i}-${b.i}`} className="emphasis">
          <path className="pointer" markerStart={shift ? undefined : 'var(--tip)'}
            d={`M${a.x} ${a.top - 8} V${bend + radius} Q${a.x} ${bend} ${a.x + radius} ${bend}
              H${b.x - radius} Q${b.x} ${bend} ${b.x} ${bend + radius} V${b.top - 8}`} />
          <LabelBox x={(a.x + b.x) / 2} y={Math.max(23, bend - 27)} text={verb} />
        </g>
      )}
      {searching && <LabelBox x={Math.max(100, targetLabel.length * 5 + 28)} y={78} text={targetLabel} />}
      {fenwick && <LabelBox x={123} y={78} text="Fenwick tree" />}
    </Canvas>
  )
}
