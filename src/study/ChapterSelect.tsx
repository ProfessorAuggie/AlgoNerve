import { chapters } from '../catalog'

type Props = { value: string; onChange: (id: string) => void; className?: string }

export function ChapterSelect({ value, onChange, className }: Props) {
  return <select value={value} onChange={e => onChange(e.target.value)} aria-label="Chapter" className={className}>
    <option value="">All chapters</option>
    {chapters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
  </select>
}
