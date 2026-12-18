import { useId } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import './diagram.css'

export type Tone = 'hot' | 'filled' | 'tinted' | 'dim' | ''
type Point = { x: number, y: number }
type Label = number | string

export function Canvas({ title, children, width = 620, height = 400 }: {
  title: string, children: ReactNode, width?: number, height?: number
}) {
  const id = useId()
  const inks = { '--hatch': `url(#${id}-lines)`, '--tip': `url(#${id}-tip)` } as CSSProperties
  return (
    <svg className="trace-art" role="img" aria-label={title} viewBox={`0 0 ${width} ${height}`} style={inks}>
      <defs>
        <pattern id={`${id}-lines`} width={5} height={5} patternUnits="userSpaceOnUse">
          <path d="M-1 1 1 -1 M0 5 5 0 M4 6 6 4" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".7" />
        </pattern>
        <marker id={`${id}-tip`} markerWidth="9" markerHeight="9" refX="6.5" refY="4.5" orient="auto-start-reverse">
          <path d="M2.5 1 6.5 4.5 2.5 8" fill="none" stroke="currentColor" strokeWidth="1" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

export function Move({ x, y, children, tone = '' }: Point & { children: ReactNode, tone?: Tone }) {
  return <g className={`moving ${tone}`} style={{ transform: `translate(${x}px,${y}px)` }}>{children}</g>
}

// The origin is the lower-left corner of the front face. Project its long
// edge up to the right and its short edge up to the left on the same grid.
export function Block({ width, height, depth, slope = .26, value, fontSize = 24 }: {
  width: number, height: number, depth: number, slope?: number, value?: Label, fontSize?: number
}) {
  const dx = width * slope
  const dz = depth * .32
  const side = `M0 0 l${-depth} ${-dz} v${-height} l${depth} ${dz}Z`
  const size = Math.min(fontSize, width * 1.34 / String(value).length, height * .71)
  return (
    <>
      <g className="outline">
        <path d={side} fill="var(--shade)" />
        <path d={side} fill="var(--hatch)" />
        <path d={`M0 0 v${-height} l${width} ${-dx} v${height}Z`} fill="var(--face)" />
        <path d={`M0 ${-height} l${-depth} ${-dz} ${width} ${-dx} ${depth} ${dz}Z`} fill="var(--lid)" />
      </g>
      {value !== undefined && <text transform={`skewY(${-Math.atan(slope) * 180 / Math.PI})`} x={width / 2}
        y={-height + Math.min(height * .5, size * .92)} dy=".35em" fontSize={size} fill="var(--letter)">{value}</text>}
    </>
  )
}

export function LabelBox({ x, y, text, tone = '', width = text.length * 10 + 34 }: Point & {
  text: string, tone?: Tone, width?: number
}) {
  return (
    <g className={tone} transform={`translate(${x},${y})`}>
      <rect x={-width / 2} y={-18} width={width} height={36} rx={18} fill="var(--face)" className="outline" />
      <text className="caption" dy=".35em" fill="var(--letter)">{text}</text>
    </g>
  )
}

export function Row({ y, name, values, width = 620 }: { y: number, name: string, values: Label[], width?: number }) {
  const line = values.length ? values.join('  ') : '∅'
  const size = Math.min(20, (width - 140) / Math.max(1, line.length * .61))
  const w = size * .61 * line.length + 36
  const x = (width - w + name.length * 10) / 2
  return (
    <g transform={`translate(${x},${y})`}>
      <text className="caption" x={-14} textAnchor="end" dy=".35em">{name}</text>
      <rect y={-19} width={w} height={38} rx={8} fill="var(--paper-raised)" className="outline" />
      <text x={w / 2} dy=".35em" fontSize={size}>{line}</text>
    </g>
  )
}
