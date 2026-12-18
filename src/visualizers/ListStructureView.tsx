import type { DataStructurePayload, Step } from '../algorithms/types'
import { useAlgorithmStore } from '../store/algorithmStore'
import { Block, Canvas, LabelBox, Move, Row } from './Pieces'

export function Stack({ items, current, label, result }: {
  items: { key: string, value: string | number }[], current?: number, label: string, result?: string
}) {
  const height = Math.min(61, 318 / Math.max(1, items.length))
  const width = label === 'Call stack' ? 230 : 146
  const count = items.length
  const x = 320 - width / 2
  const base = Math.max(245, 200 + count * height / 2)
  const top = base - height * (count - .5) - 6
  return (
    <>
      <g transform={`translate(${x - 20},${base + 17})`}>
        <Block width={width + 48} height={13} depth={55} slope={.07} />
      </g>
      {items.map(({ key, value }, i) => (
        <Move key={key} x={x} y={base - i * height} tone={i === current ? 'hot' : ''}>
          <Block width={width} height={height - 2} depth={32} slope={.07} value={value} fontSize={23} />
          <text x={-58} y={-height / 2 - 8} fontSize={17} dy=".35em">{i}</text>
        </Move>
      ))}
      {count > 0 ? <Move x={x + width + 11} y={top - 6}>
        <path d="M42 0H0" className="pointer" />
        <text x="53" dy=".35em" className="caption" textAnchor="start">{label}</text>
      </Move> :
        <LabelBox x={310} y={190} tone={result ? 'hot' : ''} text={result ?? 'Empty stack'} />}
    </>
  )
}

function Queue({ data, circular }: { data: DataStructurePayload, circular: boolean }) {
  const { elements, frontIndex, rearIndex, activeIndex } = data
  // Leave enough space for both projected ends of the base at full capacity.
  const gap = Math.min(circular ? 130 : 94, 576 / (elements.length + .8))
  const width = gap * .8
  const depth = width * .5
  const y = (x: number) => 229 - (x - 310) * .21
  const start = 310 - gap * elements.length / 2
  return (
    <>
      <g transform={`translate(${start + 6},${y(start + 6) + 21})`}>
        <Block width={gap * elements.length + depth} depth={depth + 12} height={13} slope={.21} />
      </g>
      {elements.map((value, i) => {
        const x = start + (i + .5) * gap - depth / 2
        const front = i === frontIndex
        const rear = i === rearIndex
        const role = front && rear ? 'Front / Rear' : front ? 'Front' : rear ? 'Rear' : ''
        return (
          <Move x={x} y={y(x)} key={i} tone={i === activeIndex ? 'hot' : circular && !value ? 'dim' : ''}>
            <Block width={width} depth={depth} height={68} value={circular && !value ? '∅' : value} slope={.21} />
            <text x={width / 2} y={43 - width * .1} fontSize={18}>{i}</text>
            {role && <text className="caption" y={-width * .37 - 82} x={depth * .4}>{role}</text>}
          </Move>
        )
      }).reverse()}
      {circular && <path className="pointer" d="M514 195 C605 355 215 402 145 318" />}
    </>
  )
}

function Chain({ data }: { data: DataStructurePayload }) {
  const { nodes = [], activeNodeId, actionNodeId, headId } = data
  const cols = Math.min(5, nodes.length)
  const pitch = 105
  const rows = Math.ceil(nodes.length / cols)
  const coords = nodes.map((node, i) => {
    const row = Math.floor(i / cols)
    const column = row % 2 ? cols - 1 - i % cols : i % cols
    return { ...node, x: 310 + pitch * (column - (cols - 1) / 2), y: 190 + (row - (rows - 1) / 2) * 115 }
  })
  return (
    <>
      {coords.map(node => {
        const next = coords.find(n => n.id === node.nextId)
        if (!next) return null
        const { x, y } = node
        if (next.id === headId) {
          const end = next.x - 44
          const path = rows === 1 ?
            `M${x+43} ${y} C${x+175} ${y+163} ${end-130} ${y+163} ${end} ${y}` :
            `M${x} ${y+39} V${y+63} H34 V${next.y} H${end}`
          return <path className="pointer" key={node.id} d={path} />
        }
        const dx = Math.sign(next.x - x)
        const dy = Math.sign(next.y - y)
        return <path key={node.id} className="pointer" markerStart={next.prevId === node.id ? 'var(--tip)' : undefined}
          d={`M${x + dx * 40} ${y + dy * 37} L${next.x - dx * 40} ${next.y - dy * 37}`} />
      })}
      {coords.map(({ id, x, y, value }) => (
        <Move key={id} x={x - 14} y={y + 31} tone={id === activeNodeId ? 'hot' : id === actionNodeId ? 'tinted' : ''}>
          <Block width={50} height={49} depth={21} value={value} />
          {id === headId && <text x={15} y={-83} className="caption">Head</text>}
        </Move>
      ))}
    </>
  )
}

export function ListStructureView({ step, id }: { step: Step, id: string }) {
  const data = step.payload as DataStructurePayload
  const { elements, type, activeIndex } = data
  const input = useAlgorithmStore(state => state.inputArray)
  const expression = useAlgorithmStore(state => state.dpString1)
  const empty = elements.length === 0
  const operands = id === 'postfix-eval' || id === 'prefix-eval'
  return (
    <Canvas title={step.description}>
      {type === 'stack' ? (
        <Stack label="Top" current={activeIndex}
          items={elements.map((value, i) => ({ value, key: String(i) }))} />
      ) : empty ? (
        <LabelBox x={310} y={205} text={type === 'queue' ? 'Empty queue' : 'Head → ∅'} />
      ) : type === 'queue' ? <Queue data={data} circular={id === 'circular-queue'} /> : <Chain data={data} />}
      {empty && step.action === 'init' && <Row name="Input" values={operands ? [expression] : input} y={104} />}
    </Canvas>
  )
}
