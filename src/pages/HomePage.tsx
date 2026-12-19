import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, CodeXml, LayoutGrid,
  List, Pause, Play, RotateCcw, Route, SkipBack, SkipForward, Trophy, X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { byId, chapters, lessonPath, lessons, numberLabel } from '../catalog'
import { useProgress } from '../progress'
import { last as finalStep, sortScene } from '../art/sort'
import { chapterArt } from '../art/chapters'
import './home.css'

const vertices = [[52,147],[159,50],[170,224],[280,134],[373,38],[404,227],[509,123]]
const edges = [[0,1,4],[0,2,2],[1,2,3],[1,3,6],[1,4,9],[2,3,2],[2,5,8],[3,4,2],[3,5,4],[3,6,9],[4,6,3],[5,6,5]]
const letter = (i: number) => 'ABCDEFG'[i]

// Starting at A, settle the cheapest unsettled vertex and relax its incident edges.
function cheapestRoutes() {
  const cost = vertices.map(() => Infinity)
  const previous: number[] = []
  const pending = new Set(vertices.map((_, i) => i))
  cost[0] = 0
  while (pending.size) {
    const current = [...pending].reduce((a,b) => cost[a] < cost[b] ? a : b)
    pending.delete(current)
    for (const [a, b, weight] of edges) {
      if (a !== current && b !== current) continue
      const other = current === a ? b : a
      const candidate = cost[current] + weight
      if (candidate < cost[other]) {
        cost[other] = candidate
        previous[other] = current
      }
    }
  }
  return cost.map((total, target) => {
    const path: number[] = []
    for (let n = target; n !== undefined; n = previous[n]) path.unshift(n)
    return { total, path }
  })
}
const routes = cheapestRoutes()

function MapDemo() {
  const [destination, setDestination] = useState(6)
  const { total, path } = routes[destination]
  return <div className="home-map">
    <div className="home-network" role="group" aria-label="Choose a destination from A">
      <svg viewBox="0 0 564 278" aria-hidden="true">
        <polyline key={destination} points={path.map(i => vertices[i].join(',')).join(' ')} pathLength={1}/>
        {edges.map(([a,b,weight]) => {
          const [x,y] = vertices[a]
          const [u,v] = vertices[b]
          const active = path.some((i,j) => (a === i && path[j+1] === b) || (b === i && path[j+1] === a))
          return <g key={a+'-'+b} className={active ? 'is-route' : ''}>
            <line x1={x} y1={y} x2={u} y2={v}/>
            <circle cx={(x+u)/2} cy={(y+v)/2} r={12}/>
            <text x={(x+u)/2} y={(y+v)/2+5}>{weight}</text>
          </g>
        })}
      </svg>
      {vertices.map(([x,y], i) => {
        const style = { left: (100*x/564)+'%', top: (100*y/278)+'%' }
        return i === 0 ? <span key={i} className="home-node" style={style}>A</span> :
          <button key={i} className={'home-node'+(path.includes(i) ? ' is-route' : '')}
            style={style} aria-label={'Route from A to '+letter(i)} aria-pressed={destination===i}
            onClick={() => setDestination(i)}>{letter(i)}</button>
      })}
    </div>
    <output aria-live="polite"><Route size={17}/> {path.map(letter).join(' → ')} <strong>= {total}</strong></output>
    <Link to={lessonPath('dijkstra')}>Dijkstra’s shortest paths <ArrowUpRight size={16}/></Link>
  </div>
}

function Demo() {
  const [frame, setFrame] = useState({step:0, from:0})
  const [playing, setPlaying] = useState(false)
  const [graph, setGraph] = useState(false)
  const {step, from} = frame
  const {label, svg} = sortScene(step, from)

  useEffect(() => {
    if (!playing) return
    const pause = () => setPlaying(false)
    const timer = window.setTimeout(() => {
      setFrame({step:step+1, from:step})
      if (step+1 === finalStep) pause()
    }, 1250)
    const onHidden = () => { if (document.hidden) pause() }
    const onFocus = () => { if (document.querySelector('dialog[open],.is-menu-open')) pause() }
    document.addEventListener('visibilitychange', onHidden)
    document.addEventListener('focusin', onFocus)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onHidden)
      document.removeEventListener('focusin', onFocus)
    }
  }, [playing, step])

  function move(next: number, reset=false) {
    setPlaying(false)
    setFrame({step:next, from:reset ? next : step})
  }
  function toggle() {
    if (step === finalStep) setFrame({step:0, from:0})
    setPlaying(!playing)
  }
  function switchDemo(map: boolean) {
    setPlaying(false)
    setGraph(map)
  }

  return <div className="home-demo" data-demo-step={step} aria-label="Interactive examples" role="group">
    <div className="home-sort" hidden={graph}>
      <svg viewBox="0 0 640 378" className="sort-scene" role="img" aria-label={label}
        dangerouslySetInnerHTML={{__html:svg}}/>
      <div className="sort-controls" role="group" aria-label="Bubble sort playback">
        <Link to={lessonPath('bubble-sort')}>Bubble sort <ArrowUpRight size={15}/></Link>
        <button data-demo="prev" aria-label="Previous comparison" title="Previous comparison" disabled={!step}
          onClick={() => move(step-1)}><SkipBack size={18}/></button>
        <button data-demo="play" aria-label={playing?'Pause':'Play'} title={playing?'Pause':'Play'} onClick={toggle}>
          {playing ? <Pause size={19} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}
        </button>
        <button data-demo="next" aria-label="Next comparison" title="Next comparison" disabled={step===finalStep}
          onClick={() => move(step+1)}><SkipForward size={18}/></button>
        <button data-demo="reset" aria-label="Restart" title="Restart" onClick={() => move(0,true)}><RotateCcw size={19}/></button>
      </div>
      <span className="sort-status" role="status">{label}</span>
    </div>
    <div hidden={!graph}><MapDemo/></div>
    <div className="home-dots">
      <button aria-label="Bubble sort demo" title="Bubble sort" onClick={() => switchDemo(false)} aria-pressed={!graph}/>
      <button aria-label="Shortest path demo" title="Shortest path" onClick={() => switchDemo(true)} aria-pressed={graph}/>
    </div>
    <button className="home-next-demo" aria-label={graph?'Show bubble sort':'Show shortest path'}
      onClick={() => switchDemo(!graph)}><ChevronRight size={18}/></button>
  </div>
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
  const totalDone = chapter.lessons.filter(item => completed[item.id]).length
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  return <main className="home">
    <section className="home-hero">
      <div className="home-copy">
        <h1><span>Data structures</span> <span>&amp; algorithms,</span> <span className="home-accent">step by step.
          <svg viewBox="0 0 410 22" preserveAspectRatio="none" aria-hidden="true"><path d="M2 16C78 -1 281 -6 406 13Q413 15 405 17C292 6 123 5 8 21Q-1 22 2 16Z"/></svg>
        </span></h1>
        <p>Explore {lessons.length} interactive lessons with custom inputs, visual walkthroughs, and practice questions.</p>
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
            onClick={() => { setChapter(c); dialog.current?.showModal(); dialog.current?.scrollTo(0,0); dialog.current?.querySelector('ol')?.scrollTo(0,0) }}>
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
        <div><span className="eyebrow">Chapter {numberLabel(chapter.index)} · {totalDone} / {chapter.lessons.length} completed</span><h2 id="dialog-title">{chapter.name}</h2></div>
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
      <footer>
        <Link className="btn" to={'/practice?chapter='+chapter.id}><CodeXml className="icon"/>Practice</Link>
        <Link className="btn btn--primary" to={'/challenges?chapter='+chapter.id}><Trophy className="icon"/>Challenges</Link>
      </footer>
    </dialog>
  </main>
}
