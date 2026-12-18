import type { RecursionPayload, Step } from '../algorithms/types'
import { Block, Canvas, Move, Row } from './Pieces'
import { Stack } from './ListStructureView'

function Hanoi({ data, moving }: { data: RecursionPayload, moving: boolean }) {
  const frame = data.callStack.at(-1)
  if (!data.pegs) return null
  const pegs = Object.entries(data.pegs)
  const disks = pegs.flatMap(([name, disks], i) => disks.map((disk, j) => ({
    disk, x: 124 + 186 * i, y: 279 - j * 31,
    active: moving && frame?.args.to === name && j === disks.length - 1
  })))
  return (
    <>
      <g transform="translate(61 319)">
        <Block width={545} height={18} depth={48} slope={0} />
      </g>
      {pegs.map(([name], i) => (
        <g key={name} transform={`translate(${124 + 186 * i},0)`}>
          <rect x={-7} y={64} width={14} height={228} fill="var(--shade)" className="outline" rx={6} />
          <text y={356}>{name}</text>
        </g>
      ))}
      {disks.map(({ disk, x, y, active }) => {
        const radius = 26 + disk * 9
        return (
          <Move key={disk} x={x} y={y} tone={active ? 'hot' : ''}>
            <path d={`M${-radius} 0v25a${radius} 10 0 0 0 ${2 * radius} 0v-25Z`} className="outline" fill="var(--face)" />
            <ellipse rx={radius} ry={10} className="outline" fill="var(--lid)" />
            <text y={23} fontSize={18} dy=".35em" fill="var(--letter)">{disk}</text>
          </Move>
        )
      })}
      {frame && <Row y={32} name="Move" values={[`${frame.args.n} · ${frame.args.from} → ${frame.args.to}`]} />}
    </>
  )
}

export function RecursionView({ step }: { step: Step }) {
  const data = step.payload as RecursionPayload
  const { pegs, callStack, currentFrameId, result } = data
  const items = callStack.map(frame => ({
    key: frame.id,
    value: `${frame.funcName}(${Object.values(frame.args).join(', ')})` +
      (frame.returnValue != null ? ` → ${frame.returnValue}` : '')
  }))
  return (
    <Canvas title={step.description}>
      {pegs ? <Hanoi data={data} moving={step.action === 'move-disk' || step.action === 'move-largest'} /> :
        <Stack label="Call stack" items={items} current={callStack.findIndex(item => item.id === currentFrameId)}
          result={result != null ? `Result  ${result}` : undefined} />}
    </Canvas>
  )
}
