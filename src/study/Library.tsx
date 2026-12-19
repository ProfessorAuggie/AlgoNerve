import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, File, FileCheck } from 'lucide-react'
import type { AlgorithmMeta } from '../algorithms/types'
import { chapters, lessonPath, numberLabel } from '../catalog'
import { pseudocode } from '../code'
import { guides } from '../lessons'
import { useProgress } from '../progress'
import { ChapterSelect } from './ChapterSelect'
import { interactiveExamples } from './quizzes'
import { Meter, ProgressCharts } from './ProgressCharts'
import { statusLabels, statusOf } from './status'

function Sheet({ lesson }: { lesson: AlgorithmMeta }) {
  const { id, name, description, timeComplexity, spaceComplexity } = lesson
  const guide = guides[id]
  const code = pseudocode(id)
  return <article className="study__sheet">
    <div className="study__title">
      <h3><Link to={lessonPath(id)}>{name}</Link></h3>
      <Link className="study__actions" to={lessonPath(id)}>Review<ArrowRight className="icon" /></Link>
    </div>
    <p>{interactiveExamples[id]?.frame[1] ?? description}</p>
    <p className="study__complexity"><span><strong>Time</strong> {timeComplexity}</span><span><strong>Space</strong> {spaceComplexity}</span></p>
    {code.length > 0 && <details>
      <summary>Pseudocode</summary>
      <pre><code>{code.join('\n')}</code></pre>
    </details>}
    {guide && <details>
      <summary>Worked example</summary>
      <ol>{guide.steps.map(([title, explanation], i) =>
        <li key={i}><b>{title}</b> · {explanation}</li>)}</ol>
    </details>}
  </article>
}

function Row({ lesson }: { lesson: AlgorithmMeta }) {
  const progress = useProgress()
  const status = statusOf(lesson.id, progress)
  const done = status === 'done'
  return <Link className={'study__row' + (done ? ' is-done' : '')} to={lessonPath(lesson.id)}>
    {done ? <FileCheck className="icon" /> : <File className="icon" />}
    <span>{lesson.name}</span>
    <small>{status === 'started' ? 'Step ' + (progress.positions[lesson.id] + 1) : statusLabels[status]}</small>
    <ChevronRight className="icon" />
  </Link>
}

function fold(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, '')
}

export function Library({ progress, initialChapter }: { progress: boolean; initialChapter: string }) {
  const state = useProgress()
  const [chapter, setChapter] = useState(initialChapter)
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  // Preserve which cards were open while printing the filtered sheets.
  useEffect(() => {
    if (progress) return
    let closed: HTMLDetailsElement[] = []
    function expand() {
      closed = Array.from(document.querySelectorAll<HTMLDetailsElement>('.study__sheet details:not([open])'))
      for (const section of closed) section.open = true
    }
    function restore() {
      for (const section of closed) section.open = false
      closed = []
    }
    window.addEventListener('beforeprint', expand)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', expand)
      window.removeEventListener('afterprint', restore)
    }
  }, [progress])
  const query = fold(search.trim())
  const groups = chapters.filter(c => !chapter || chapter === c.id).map(c => ({
    ...c,
    done: c.lessons.filter(l => state.completed[l.id]).length,
    shown: c.lessons.filter(l => {
      if (status && statusOf(l.id, state) !== status) return false
      if (!query) return true
      return fold([c.name, l.name, ...l.tags, l.timeComplexity, l.spaceComplexity, l.description,
        interactiveExamples[l.id]?.frame[1]].join(' ')).includes(query)
    }),
  })).filter(c => c.shown.length)
  const count = groups.reduce((total, c) => total + c.shown.length, 0)
  return <>
    {progress && <ProgressCharts chapter={chapter} status={status} onChapter={setChapter} onStatus={setStatus} />}
    <div className="study__tools">
      <input type="search" aria-label="Filter lessons" placeholder="Filter lessons" value={search} onChange={e => setSearch(e.target.value)} />
      <ChapterSelect value={chapter} onChange={setChapter} />
      {progress
        ? <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Progress">
            <option value="">All lessons</option>
            {Object.entries(statusLabels).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        : <button className="btn" onClick={() => window.print()}>Print</button>}
      <output aria-live="polite">{count} {count === 1 ? 'lesson' : 'lessons'}</output>
    </div>
    {groups.map(c => <section className="study__chapter card" key={c.id}>
      <header className="study__title">
        <span className="eyebrow">{numberLabel(c.index)}</span>
        <h2>{c.name}</h2>
        {progress && <><Meter done={c.done} total={c.lessons.length} /><small>{c.done} / {c.lessons.length}</small></>}
      </header>
      {c.shown.map(lesson => progress
        ? <Row key={lesson.id} lesson={lesson} />
        : <Sheet key={lesson.id} lesson={lesson} />)}
    </section>)}
    {!count && <p className="study__empty">
      No lessons match these filters.{' '}
      <button onClick={() => { setSearch(''); setChapter(''); setStatus('') }}>Clear filters</button>
    </p>}
  </>
}
