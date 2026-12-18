import type { Frame } from './lessons/types'
import { Block, Canvas, Move } from './visualizers/Pieces'

// Use a common pitch for equal-length rows so a column stays aligned across steps.
export function Tiles({ frame }: { frame: Frame }) {
  const [title, , rows, focus = {}] = frame
  const entries = Object.entries(rows)
  const n = entries.length
  const labelWidth = Math.min(168, 38 + 10 * Math.max(...Object.keys(rows).map(s => s.length)))
  const height = Math.max(310, n * 96 + 52)
  const spacing = Math.min(112, (height - 26) / n)
  const label = entries.map(([name, items]) => name + ' ' + items.join(', ')).join('. ')
  return <Canvas title={title + '. ' + label} height={height} width={660}>
    {entries.map(([name, raw], i) => {
      const values = raw.length ? raw : ['∅']
      const row = (height - (n - 1) * spacing) / 2 + i * spacing
      const available = 608 - labelWidth
      const longest = Math.max(...entries.filter(([,v]) => v.length === raw.length)
        .flatMap(([,v]) => v.map(value => String(value).length)), 1)
      const pitch = Math.min(available / values.length, Math.max(83, longest * 15 + 30))
      const w = pitch - Math.min(12,pitch * .13)
      const left = (660 - labelWidth - pitch * values.length) / 2
      const start = left + labelWidth + 16
      const angle = Math.min(.15, 40 / (w * values.length))
      return <g key={name}>
        <text className="caption" transform={'translate(' + (start - 42) + ' ' + (row + 6) + ')'}
          style={{fontSize: Math.min(21,(labelWidth - 12) / (name.length * .55))}} textAnchor="end">{name}</text>
        {values.map((value,j) => {
          const active = focus[name]?.includes(j)
          const x = start + j * pitch
          const y = row + 34 - (j - values.length / 2) * pitch * angle - (active ? 9 : 0)
          return <Move key={String(value) + ':' + values.slice(0,j).filter(other => other === value).length}
            x={x} y={y} tone={active ? 'hot' : !raw.length ? 'dim' : ''}>
            <Block width={w} depth={Math.min(21, w * .32)} height={54} slope={angle} value={value} fontSize={28}/>
          </Move>
        }).reverse()}
      </g>
    })}
  </Canvas>
}
