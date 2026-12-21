import { BrowserRouter, Navigate, Route, Routes, useLocation, useMatch, useNavigationType } from 'react-router-dom'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { HomePage } from './pages/HomePage'
import { DocumentationPage } from './pages/DocumentationPage'
import { Finder, Header, Sidebar } from './Navigation'
import { byId } from './catalog'
import './study/study.css'
import './pages/lesson.css'
import { illustrationDefs } from './art/chapters'
import './layout.css'

const VisualizerPage = lazy(() => import('./pages/VisualizerPage').then(m => ({default: m.VisualizerPage})))
const StudyPage = lazy(() => import('./study/StudyPage').then(m => ({default: m.StudyPage})))
const InteractiveConsole = lazy(() => import('./controls/InteractiveConsole').then(m => ({default: m.InteractiveConsole})))
const sections = ['practice','cheatsheets','challenges','progress'] as const
const pageDescriptions: Record<string, string> = {
  '/documentation': 'Get started with AlgoNerve. Learn how to edit inputs, run a lesson and use the keyboard shortcuts and interactive console.',
  '/practice': 'Identify data structures and algorithms from illustrated examples and clues.',
  '/cheatsheets': 'Compare time and space complexity and review pseudocode for each algorithm.',
  '/challenges': 'Predict algorithm results and check your reasoning against worked answers.',
  '/progress': 'Review completed lessons, weekly progress and quiz scores in this browser.',
}
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
const defaultDescription = description?.content ?? ''
const scrollPositions = new Map<string, number>()

function Course() {
  const { pathname, key } = useLocation()
  const action = useNavigationType()
  const id = useMatch('/visualize/:id')?.params.id
  const lesson = byId.get(id ?? '')
  const home = pathname === '/'
  const [menu, showMenu] = useState(false)
  const [finder, showFinder] = useState(false)
  const [consoleOpen, showConsole] = useState(false)
  const openConsole = () => showConsole(true)
  const closeMenu = useCallback(() => {
    showMenu(false)
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.topbar__menu')?.focus({preventScroll:true}))
  }, [])
  const search = () => {
    showFinder(true)
  }
  useLayoutEffect(() => {
    const name = lesson?.name ?? pathname.slice(1, 2).toUpperCase() + pathname.slice(2)
    document.title = name ? name + ' · AlgoNerve' : 'AlgoNerve'
    if (description) description.content = lesson?.description ?? pageDescriptions[pathname] ?? defaultDescription
    window.scrollTo(0, action === 'POP' ? scrollPositions.get(key) ?? 0 : 0)
    return () => { scrollPositions.set(key, window.scrollY) }
  }, [action, key, lesson, pathname])
  useEffect(() => {
    const resize = matchMedia('(min-width:1100px)')
    const fullscreen = () => { if (resize.matches) showMenu(false) }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === '`' && !menu) {
        if (consoleOpen) {
          event.preventDefault()
          showConsole(false)
        } else if (!document.querySelector('dialog[open]') &&
          !(event.target as HTMLElement).closest('input,select,textarea,[contenteditable]')) {
          event.preventDefault()
          showConsole(true)
        }
      }
      if (event.key === 'Escape' && menu) closeMenu()
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (finder) showFinder(false)
        else if (!document.querySelector('dialog[open]') && !menu) search()
      }
    }
    window.addEventListener('keydown', handleKey)
    resize.addEventListener('change', fullscreen)
    return () => {
      window.removeEventListener('keydown', handleKey)
      resize.removeEventListener('change', fullscreen)
    }
  }, [closeMenu, menu, finder, consoleOpen])

  return <div className={'app' + (home ? ' is-home' : lesson ? '' : ' is-studying') + (menu ? ' is-menu-open' : '')}>
    <div className="defs" dangerouslySetInnerHTML={{__html:illustrationDefs}}/>
    <Header menu={menu} open={() => showMenu(true)} openConsole={openConsole} search={search}/>
    <div className="workspace">
      <Sidebar key={id} id={id} menu={menu} close={closeMenu}/>
      <div className="route-content" inert={menu}>
        <Suspense fallback={<p className="loading" role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/visualize/:id" element={lesson ? <VisualizerPage key={id} algo={lesson} obscured={menu || finder || consoleOpen}/> : <Navigate to="/" replace/>}/>
          <Route path="/documentation" element={<DocumentationPage openConsole={openConsole}/>}/>
          {sections.map(section => <Route key={section} path={'/' + section} element={<StudyPage section={section} key={section}/>}/>)}
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
        </Suspense>
      </div>
    </div>
    <footer className="project-footer" inert={menu}>
      <span>AlgoNerve · A project by <strong>Vaibhav Kushwaha</strong></span>
      <nav aria-label="Other projects">
        <a href="https://algohub-auggie.vercel.app/">AlgoHub</a>
        <a href="https://dsalgolab.vercel.app/">DSAlgo Lab</a>
        <a href="https://codenerve.vercel.app/">CodeNerve</a>
      </nav>
    </footer>
    {finder && <Finder close={() => showFinder(false)}/>}
    {consoleOpen && <Suspense fallback={null}><InteractiveConsole close={() => showConsole(false)}/></Suspense>}
  </div>
}

export default function App() {
  return <BrowserRouter><Course/></BrowserRouter>
}
