import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight, BookOpen, ChartColumn, Check, ChevronRight, CircleHelp, CodeXml, File,
  FileText, Folder, FolderOpen, Menu, Moon, Search, Sun, Terminal, Trophy, X,
} from 'lucide-react'
import { byId, chapters, lessonPath, lessons, numberLabel } from './catalog'
import { Modal } from './Modal'
import { useProgress } from './progress'
import { currentTheme, setTheme } from './theme'

function Sections({mobile = false}) {
  const { last } = useProgress()
  const { pathname } = useLocation()
  const links = [
    ['Learn', BookOpen, lessonPath(last ?? lessons[0].id)],
    ['Practice', CodeXml, '/practice'],
    ['Cheatsheets', FileText, '/cheatsheets'],
    ['Challenges', Trophy, '/challenges'],
    ['Progress', ChartColumn, '/progress'],
  ] as const
  return <nav aria-label="Sections" className={mobile ? 'sidebar__nav' : 'nav'}>
    {links.map(([name, Icon, route]) => {
      const active = name === 'Learn' ? pathname.startsWith('/visualize/') : pathname === route
      return <Link key={name} to={route} title={name} aria-current={active ? 'page' : undefined}
        className={'nav__item' + (active ? ' is-active' : '')}><Icon className="icon"/><span>{name}</span></Link>
    })}
    {mobile && <Link to="/documentation" className="nav__item"><CircleHelp className="icon"/>Guide</Link>}
  </nav>
}

function subscribeTheme(listener: () => void) {
  window.addEventListener('theme-changed', listener)
  return () => window.removeEventListener('theme-changed', listener)
}

export function Header({menu, open, search, openConsole}: {menu:boolean, open:()=>void, search:()=>void, openConsole:()=>void}) {
  const dark = useSyncExternalStore(subscribeTheme, currentTheme) === 'dark'
  const themeLabel = dark ? 'Switch to the light theme' : 'Switch to the dark theme'
  return <header className="topbar" inert={menu}>
    <button className="tool-btn tool-btn--icon topbar__menu" onClick={open}
      aria-expanded={menu} aria-label="Course contents"><Menu className="icon"/></button>
    <Link to="/" className="brand" aria-label="AlgoNerve home" aria-describedby="byline">
      <img className="brand__mark" src="/favicon.svg?v=3" alt="" width="32" height="32"/>
      <span className="brand__name">Algo<mark>Nerve</mark></span>
      <span className="brand__byline" id="byline">By Vaibhav Kushwaha</span>
    </Link>
    <Sections/>
    <div className="topbar__tools">
      <button className="search" onClick={search} aria-label="Search topics and algorithms" title="Search (Ctrl + K)">
        <Search className="icon"/><span className="search__hint">Search topics, algorithms...</span><kbd>Ctrl K</kbd>
      </button>
      <Link className="tool-btn tool-btn--icon guide-link" to="/documentation" aria-label="Documentation" title="Documentation">
        <CircleHelp className="icon"/>
      </Link>
      <button className="tool-btn tool-btn--icon" onClick={openConsole} title="Interactive console" aria-label="Interactive console">
        <Terminal className="icon"/>
      </button>
      <button type="button" className="tool-btn tool-btn--icon projects-trigger" popoverTarget="projects-list" title="Projects" aria-label="Projects">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/></svg>
        <span>Projects</span>
      </button>
      <div id="projects-list" popover="auto" role="navigation" aria-label="All projects" lang="en" dir="ltr">
        <strong>Projects</strong>
        <a href="https://algohub-auggie.vercel.app/"><span>AlgoHub<small>Explore the collection</small></span><b aria-hidden="true">→</b></a>
        <a href="https://dsalgolab.vercel.app/"><span>DSAlgo Lab<small>Learn data structures</small></span><b aria-hidden="true">→</b></a>
        <a href="https://codenerve.vercel.app/"><span>CodeNerve<small>Practice coding problems</small></span><b aria-hidden="true">→</b></a>
        <div aria-current="true"><span>AlgoNerve<small>Visualize algorithms</small></span><b>Current</b></div>
      </div>
      <button className="tool-btn tool-btn--icon" aria-label={themeLabel} title={themeLabel}
        onClick={() => setTheme(dark ? 'light' : 'dark')}>
        {dark ? <Sun className="icon"/> : <Moon className="icon"/>}
      </button>
    </div>
  </header>
}

export function Sidebar({id,menu,close}: {id?:string, menu:boolean, close:()=>void}) {
  const {completed} = useProgress()
  const active = byId.get(id ?? '')?.category
  const [expanded, expand] = useState(new Set([active]))
  const tree = useRef<HTMLElement>(null)
  const closer = useRef<HTMLButtonElement>(null)
  const count = Object.keys(completed).length
  useLayoutEffect(() => {
    if (menu) closer.current?.focus({preventScroll:true})
    const view = tree.current!
    const row = view.querySelector<HTMLElement>('[aria-current=page]')
    if (!row) return
    const reveal = () => {
      if (!view.clientHeight || !row.offsetHeight) return
      const top = row.getBoundingClientRect().top - view.getBoundingClientRect().top
      if (top < 0 || top + row.offsetHeight > view.clientHeight) view.scrollTop += top - view.clientHeight / 2
    }
    reveal()
    const observer = new ResizeObserver(reveal)
    observer.observe(view)
    return () => observer.disconnect()
  }, [menu, id])
  return <>
    {menu && <button className="scrim" aria-label="Dismiss menu" tabIndex={-1} onClick={close}/>}
    <aside className="sidebar" aria-label="Course navigation" onClick={e => {
      if (menu && (e.target as HTMLElement).closest('a')) close()
    }}>
      <Sections mobile/>
      <div className="sidebar__head">
        <Folder className="icon sidebar__icon"/><h2>Course</h2><span>{lessons.length} lessons</span>
        <button className="menu-close" ref={closer} onClick={close} aria-label="Close course menu"><X size={20}/></button>
      </div>
      <nav aria-label="Chapters" className="tree" ref={tree}>
        {chapters.map(chapter => {
          const isOpen = expanded.has(chapter.id)
          const FolderIcon = isOpen ? FolderOpen : Folder
          return <div key={chapter.id} className={'tree__chapter' + (isOpen ? ' is-open' : '') + (active === chapter.id ? ' is-current' : '')}>
            <button className="tree__row" aria-expanded={isOpen} onClick={() => {
              const next = new Set(expanded)
              if (isOpen) next.delete(chapter.id)
              else next.add(chapter.id)
              expand(next)
            }}>
              <ChevronRight className="icon tree__caret"/><FolderIcon className="icon tree__folder"/>
              <span className="tree__title" title={chapter.name}>{numberLabel(chapter.index)}. {chapter.name}</span>
              <span className="tree__count">{chapter.lessons.filter(l => completed[l.id]).length}/{chapter.lessons.length}</span>
            </button>
            <div className="tree__fold" inert={!isOpen}><ul className="tree__lessons">
              {chapter.lessons.map(l => <li key={l.id}>
                <Link to={lessonPath(l.id)} aria-current={l.id === id ? 'page' : undefined}
                  className={'tree__lesson' + (l.id === id ? ' is-active' : '') + (completed[l.id] ? ' is-done' : '')}>
                  {completed[l.id] ? <Check className="icon" aria-label="Completed"/> : <File className="icon"/>}{l.name}
                </Link>
              </li>)}
            </ul></div>
          </div>
        })}
      </nav>
      <Link to="/progress" className="progress-pill"><strong>Progress</strong>
        <span className="meter"><span style={{width: count / lessons.length * 100 + '%'}}/></span>
        <span className="progress-pill__count">{count} / {lessons.length}</span>
      </Link>
    </aside>
  </>
}

export function Finder({close}: {close:()=>void}) {
  const [text, filter] = useState('')
  const [selected, select] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const {completed} = useProgress()
  const q = text.toLowerCase().trim()
  const results = chapters.flatMap(c => c.lessons.map(l => ({
    ...l, chapter: c.name, title: l.name.toLowerCase()
  }))).filter(l => [l.title,l.id,l.chapter,l.description,...l.tags].join(' ').toLowerCase().includes(q))
    .sort((a,b) => Number(b.title.startsWith(q)) - Number(a.title.startsWith(q)))
  useEffect(() => {
    list.current?.querySelector('.is-selected')?.scrollIntoView({block: 'nearest'})
  }, [text, selected])
  return <Modal title="Search algorithms" className="lookup" close={close}>
    <div className="finder__panel">
      <div className="finder__field"><Search className="icon"/>
        <input data-initial-focus type="search" aria-label="Search" placeholder="Search topics, algorithms..." value={text}
          onChange={e => { filter(e.target.value); select(0) }}
          onKeyDown={e => {
            if (!results.length) return
            if (e.key === 'Enter') { e.preventDefault(); navigate(lessonPath(results[selected].id)); close() }
            if (['ArrowUp','ArrowDown'].includes(e.key)) {
              e.preventDefault()
              select((selected + (e.key === 'ArrowUp' ? -1 : 1) + results.length) % results.length)
            }
          }}/>
        <button aria-label="Close search" onClick={close}><X className="icon"/></button>
      </div>
      <div className="finder__list" ref={list}>
        <div className="finder__section">
          <span>{q ? 'Results' : 'All lessons'}</span>
          <span role="status" aria-atomic="true">
            {results.length} {results.length === 1 ? 'lesson' : 'lessons'}
            {results[selected] && <span className="sr-only">. {results[selected].name}, result {selected + 1} of {results.length}</span>}
          </span>
        </div>
        {results.length === 0 && <p className="finder__empty">No matching lessons. Try a topic such as “tree” or “sorting”.</p>}
        {results.map((l,i) => <Link to={lessonPath(l.id)} key={l.id} onClick={close}
          className={'finder__row' + (selected === i ? ' is-selected' : '')}>
          <span className="finder__tile">{completed[l.id] ? <Check className="icon"/> : <File className="icon"/>}</span>
          <span className="finder__text">
            <span className="finder__title"><b>{l.name}</b><small>{l.chapter}</small></span>
            <span className="finder__sub">{l.description}</span>
          </span><ArrowRight className="icon"/>
        </Link>)}
      </div>
    </div>
  </Modal>
}
