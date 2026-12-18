import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CodeXml, Trophy } from 'lucide-react'
import { byId, chapters, lessons, numberLabel } from '../catalog'
import { useProgress } from '../progress'
import { statusLabels, statusOf, type Status, type Progress } from './status'

function percent(value: number, total: number) {
  return 100 * value / total + '%'
}

export function Meter({ done, total }: { done: number; total: number }) {
  return <span className="meter" aria-hidden="true"><span style={{ width: percent(done, total) }} /></span>
}

function Axis({ max }: { max: number }) {
  return <div className="progress-axis" aria-hidden="true">
    {[1, 0.5, 0].map(t => <span key={t} style={{ bottom: 100 * t + '%' }}>{max * t}</span>)}
  </div>
}

function WeeklyGraph({ completed }: { completed: Progress['completed'] }) {
  const days = lessons.filter(({ id }) => completed[id])
    .map(({ id }) => new Date(completed[id]).toDateString())
  const today = new Date()
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + i)
    return { date, count: days.filter(day => day === date.toDateString()).length }
  })
  const max = Math.max(2, ...week.map(({ count }) => Math.ceil(count / 2) * 2))
  const total = week.reduce((sum, day) => sum + day.count, 0)
  const weekday = new Intl.DateTimeFormat('en', { weekday: 'short' })
  const range = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' })
  return <>
    <div className="progress-plot progress-week">
      <Axis max={max} />
      {week.map(({ date, count }) => (
        <div className="progress-column" key={date.toDateString()} title={date.toDateString() + ' · ' + count + ' completed'}>
          <span className="progress-day-bar" style={{ height: percent(count, max) }}><b>{count}</b></span>
          <span className="progress-tick">{weekday.format(date)}</span>
        </div>
      ))}
    </div>
    <div className="progress-caption">
      <strong>Lessons completed · {total}</strong>
      <span>{range.format(week[0].date)} – {range.format(today)}</span>
    </div>
  </>
}

type Filter = { chapter: string; onChapter: (id: string) => void }
type Props = Filter & { status: string; onStatus: (key: string) => void }

function counts(ids: string[], progress: Progress) {
  const amounts = { done: 0, started: 0, remaining: 0 }
  for (const id of ids) amounts[statusOf(id, progress)]++
  return amounts
}

// Keep every chapter target wide enough to tap, with one scale across pages.
const pageSize = 11
const maxHeight = Math.ceil(Math.max(...chapters.map(c => c.lessons.length)) / 2) * 2

function ChapterGraph({ chapter, onChapter }: Filter) {
  const progress = useProgress()
  const preferred = chapter || byId.get(progress.last ?? '')?.category
  const selected = chapters.find(c => c.id === preferred) ?? chapters[0]
  const [page, setPage] = useState(Math.floor(selected.index / pageSize))
  const [hover, setHover] = useState('')
  const visible = chapters.slice(page * pageSize, (page + 1) * pageSize)
  const current = visible.find(c => c.id === hover) ?? visible.find(c => c === selected) ?? visible[0]
  const { done, started } = counts(current.lessons.map(l => l.id), progress)

  function move(delta: number) {
    setHover('')
    setPage(page + delta)
  }

  return <>
    <div className="progress-plot" style={{ '--max': maxHeight } as CSSProperties} onMouseLeave={() => setHover('')}>
      <Axis max={maxHeight} />
      {visible.map(c => {
        const tally = counts(c.lessons.map(l => l.id), progress)
        const label = c.name + ' · Completed ' + tally.done + ' / ' + c.lessons.length + ' · In progress ' + tally.started
        return <button key={c.id} className="progress-column" aria-label={label} aria-pressed={c.id === chapter}
          onClick={() => onChapter(chapter === c.id ? '' : c.id)}
          onFocus={() => setHover(c.id)} onBlur={() => setHover('')} onMouseEnter={() => setHover(c.id)}>
          {c.lessons.map((l, i) =>
            <span key={l.id} className={'progress-block is-' + (i < tally.done ? 'done' : i < tally.done + tally.started ? 'started' : 'remaining')} />
          )}
          <span className="progress-tick">{numberLabel(c.index)}</span>
        </button>
      })}
    </div>
    <div className="progress-chart-footer">
      <div className="progress-caption" aria-live="polite">
        <strong>{numberLabel(current.index)} · {current.name}</strong>
        <span>Completed {done}/{current.lessons.length} · In progress {started}</span>
      </div>
      <div className="progress-pages">
        <button aria-label="Previous chapters" disabled={page === 0} onClick={() => move(-1)}><ChevronLeft className="icon" /></button>
        <button aria-label="Next chapters" disabled={(page + 1) * pageSize >= chapters.length} onClick={() => move(1)}><ChevronRight className="icon" /></button>
      </div>
    </div>
  </>
}

function Scores({ rounds }: { rounds: Progress['rounds'] }) {
  return <div className="study__stats progress-scores">
    {['practice', 'challenges'].map(key => {
      const records = Object.entries(rounds).filter(([id]) => id.startsWith(key + ':')).map(([, value]) => value)
      const count = records.reduce((total, entry) => total + entry.count, 0)
      const best = Math.round(100 * Math.max(0, ...records.map(item => item.best / item.total)))
      return <Link className="study__stat panel" to={'/' + key} key={key}>
        <span>{key === 'practice' ? <><CodeXml className="icon" />Practice</> : <><Trophy className="icon" />Challenges</>}</span>
        <b>{count ? best + '%' : '—'}</b>
        <small>Best score · Rounds {count}</small>
        <Meter done={best} total={100} />
      </Link>
    })}
  </div>
}

export function ProgressCharts({ chapter, onChapter, status, onStatus }: Props) {
  const [week, setWeek] = useState(false)
  const progress = useProgress()
  const tally = counts(lessons.map(l => l.id), progress)
  const done = percent(tally.done, lessons.length)
  const visited = percent(tally.done + tally.started, lessons.length)
  return <div data-progress-graphs>
    <div className="progress-charts">
      <section className="panel progress-overview">
        <h2>Course progress</h2>
        <div className="progress-breakdown">
          <div className="progress-ring" style={{ '--done': done, '--visited': visited } as CSSProperties}>
            <strong>{Math.round(100 * tally.done / lessons.length)}%</strong>
            <small>{tally.done} / {lessons.length}</small>
            <span className="sr-only">Completed</span>
          </div>
          <div className="progress-legend">
            {(Object.keys(statusLabels) as Status[]).map(key =>
              <button key={key} aria-pressed={status === key} onClick={() => onStatus(status === key ? '' : key)}>
                <span className={'progress-key is-' + key} />{statusLabels[key]}<b>{tally[key]}</b>
              </button>
            )}
          </div>
        </div>
      </section>
      <section className="panel progress-detail">
        <header>
          <h2>Lessons</h2>
          <div className="progress-toggle">
            <button aria-pressed={!week} onClick={() => setWeek(false)}>By chapter</button>
            <button aria-pressed={week} onClick={() => setWeek(true)}>Last 7 days</button>
          </div>
        </header>
        {week
          ? <WeeklyGraph completed={progress.completed} />
          : <ChapterGraph key={chapter} chapter={chapter} onChapter={onChapter} />}
      </section>
    </div>
    <Scores rounds={progress.rounds} />
  </div>
}
