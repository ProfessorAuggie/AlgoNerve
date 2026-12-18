import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, LayoutGrid, List, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { byId, chapters, lessonPath, lessons, numberLabel } from '../catalog'
import { useProgress } from '../progress'
import { mountDemo } from '../art/sort'
import { chapterArt } from '../art/chapters'
import './home.css'

function Demo() {
  const scene = useRef<HTMLDivElement>(null)
  useEffect(() => mountDemo(scene.current!, {
    sorting: 'Bubble sort', previous: 'Previous comparison', next: 'Next comparison',
    play: 'Play', pause: 'Pause', restart: 'Restart', swap: 'Swap', sorted: 'Sorted', compare: 'Compare',
  }), [])
  return <div className="home-demo" ref={scene} />
}

function readLayout() {
  try { return localStorage.getItem('algonerve:layout') === 'list' ? 'list' : 'grid' }
  catch { return 'grid' }
}

export function HomePage() {
  const {last, positions, completed} = useProgress()
  const recent = byId.get(last ?? '')
  const start = lessonPath(last ?? lessons[0].id)
  const [layout, setLayout] = useState(readLayout)
  const [chapter, setChapter] = useState(chapters[0])
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  return <main className="home">
    <section className="home-hero">
      <div className="home-copy">
        <h1><span>Data structures</span> <span>&amp; algorithms,</span> <span className="home-accent">step by step.
          <svg viewBox="0 0 410 22" preserveAspectRatio="none" aria-hidden="true"><path d="M2 16C78 -1 281 -6 406 13Q413 15 405 17C292 6 123 5 8 21Q-1 22 2 16Z"/></svg>
        </span></h1>
        <p>Explore {lessons.length} lessons with interactive diagrams, pseudocode, and hands-on practice.</p>
        <div className="home-actions">
          <Link to={start} className="btn btn--primary home-start">{recent ? 'Resume learning' : 'Start learning'} <ArrowRight className="icon"/></Link>
          <button className="btn home-browse" onClick={() => {
            heading.current?.focus({ preventScroll: true })
            heading.current?.closest('section')?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
          }}>Browse chapters <ArrowDown className="icon"/></button>
        </div>
        {recent && <Link className="home-recent" to={start}><BookOpen className="icon"/>{recent.name} · Step {(positions[recent.id] ?? 0) + 1}</Link>}
      </div>
      <Demo/>
    </section>
    <section className="home-catalog" aria-labelledby="chapters">
      <header className="home-catalog-head">
        <h2 ref={heading} id="chapters" tabIndex={-1}>Course chapters <span>{chapters.length}</span></h2>
        <div className="home-layout">
          {([['grid', LayoutGrid], ['list', List]] as const).map(([mode, Icon]) =>
            <button key={mode} aria-label={mode === 'grid' ? 'Grid view' : 'List view'} aria-pressed={layout === mode}
              onClick={() => {
                setLayout(mode)
                try { localStorage.setItem('algonerve:layout', mode) } catch { /* Optional preference. */ }
              }}><Icon className="icon"/></button>)}
        </div>
      </header>
      <div className="home-chapters" data-layout={layout}>
        {chapters.map(c => {
          const count = c.lessons.length
          const done = c.lessons.filter(l => completed[l.id]).length
          return <button className="home-chapter card" key={c.id} aria-haspopup="dialog"
            onClick={() => { setChapter(c); dialog.current?.showModal(); dialog.current?.querySelector('ol')?.scrollTo(0,0) }}>
            <span className="home-index">{numberLabel(c.index)}</span>
            <span className="art-wrap" dangerouslySetInnerHTML={{__html: chapterArt[c.index]}} />
            <span className="home-chapter-info"><strong>{c.name}</strong>
              <span className="home-count">{done ? done + '/' + count + ' done' : count + ' lessons'}</span>
            </span>
            <span className="home-go">{done === count ? <Check className="icon"/> : <ArrowUpRight className="icon"/>}</span>
            <span className="home-meter" style={{width: 100 * done / count + '%'}}/>
          </button>
        })}
      </div>
    </section>
    <dialog ref={dialog} className="home-dialog" aria-labelledby="dialog-title" onClick={e => {
      if (e.currentTarget === e.target) dialog.current?.close()
    }}>
      <header>
        <span className="art-wrap" dangerouslySetInnerHTML={{__html: chapterArt[chapter.index]}} />
        <div><span className="eyebrow">Chapter {numberLabel(chapter.index)}</span><h2 id="dialog-title">{chapter.name}</h2></div>
        <button className="home-close" aria-label="Close" onClick={() => dialog.current?.close()}><X className="icon" /></button>
      </header>
      <ol>{chapter.lessons.map((item,i) => <li key={item.id}>
        <Link to={lessonPath(item.id)} onClick={() => dialog.current?.close()}>
          <span className="home-num">{completed[item.id] ? <Check className="icon" aria-label="Completed"/> : numberLabel(i)}</span>
          <b>{item.name}</b>
          {!completed[item.id] && positions[item.id] > 0 && <small>Step {positions[item.id]+1}</small>}
          <ArrowRight className="icon"/>
        </Link>
      </li>)}</ol>
    </dialog>
  </main>
}
