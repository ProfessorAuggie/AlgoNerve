import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Clock, CodeXml, Lightbulb, Pause,
  Play, RotateCcw, SlidersHorizontal, Trophy, X,
} from 'lucide-react'
import { chapters, lessons, lessonPath, numberLabel } from '../catalog'
import type { AlgorithmMeta, Step } from '../algorithms/types'
import { useAlgorithmStore } from '../store/algorithmStore'
import { guides } from '../lessons'
import { insights } from '../lessons/insights'
import { getProgress, recordStep } from '../progress'
import { hasInput } from '../inputs/config'
import { InputPanel } from '../inputs/InputPanel'
import { Diagram } from '../visualizers/Diagram'
import { Tiles } from '../Tiles'
import { Modal } from '../Modal'
import { pseudocode } from '../code'

const titles: Record<string, string> = {
  init: 'Set up the example', done: 'Read the result', midpoint: 'Find the middle',
  compare: 'Compare values', found: 'Target found', 'not-found': 'No match',
  'narrow-right': 'Search the right half', 'narrow-left': 'Search the left half',
  'outer-loop': 'Start a pass', 'sorted': 'Lock in a value', 'new-min': 'Update the candidate',
  'no-swap': 'Keep the order', 'partition-end': 'Place the pivot', 'pivot': 'Choose a pivot',
  'exponential-step': 'Double the bound', 'jump-limit': 'Locate the block',
  'dfs1': 'Start the first search', 'dfs2': 'Search from the endpoint', addEdge: 'Add an edge',
  'eval-operator': 'Apply the operator', 'calc': 'Calculate the result', 'select-min-f': 'Choose the lowest score',
  'avl-double-prep': 'Prepare a double rotation', 'avl-insert-start': 'Find the insertion point',
  'avl-insert-leaf': 'Insert a leaf', 'avl-compare': 'Compare keys', 'avl-rebalanced': 'Check the balance',
  'rotate-left-prep': 'Rotate left', 'rotate-right-prep': 'Rotate right', 'record-inorder': 'Record the value',
  'eval': 'Evaluate the expression', 'heapify-compare': 'Compare children', 'heapify-swap': 'Restore the heap',
  'recurse-1': 'Clear the top disks', 'recurse-2': 'Rebuild the tower',
}
function title(step: Step, guided: boolean) {
  if (guided) return step.action
  return titles[step.action] ?? step.action.replace(/[-_]/g, ' ').replace(/^./, x => x.toUpperCase())
}

function useLesson(id: string) {
  const key = useLocation().key
  useLayoutEffect(() => {
    const {selectAlgorithm, setStepIndex, setIsPlaying} = useAlgorithmStore.getState()
    const {positions, completed, last} = getProgress()
    selectAlgorithm(id)
    const {steps} = useAlgorithmStore.getState()
    const saved = positions[id]
    // An input change can shorten the trace. Don't give credit just because a
    // stale position would be clamped to the final step.
    if (Number.isInteger(saved) && saved >= 0 && saved < steps.length &&
        (saved < steps.length - 1 || completed[id] && last === id)) {
      setStepIndex(saved)
    }
    function save() {
      const state = useAlgorithmStore.getState()
      if (state.selectedAlgo?.id === id) recordStep(id, state.currentStepIndex, state.steps.length)
    }
    save()
    const unsubscribe = useAlgorithmStore.subscribe((next, prev) => {
      if (next.currentStepIndex !== prev.currentStepIndex || next.steps !== prev.steps) save()
    })
    return () => { unsubscribe(); setIsPlaying(false) }
  }, [id, key])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement
      if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented ||
          el.closest('input,textarea,select,[contenteditable]') || document.querySelector('dialog[open],.is-menu-open')) return
      const state = useAlgorithmStore.getState()
      if (event.key === 'ArrowLeft') state.prevStep()
      else if (event.key === 'ArrowRight') state.nextStep()
      else if (event.key.toLowerCase() === 'r') state.resetPlayback()
      else if (event.key === ' ' && !el.closest('button,a,summary')) state.setIsPlaying(!state.isPlaying)
      else return
      event.preventDefault()
    }
    const onHidden = () => { if (document.hidden) useAlgorithmStore.getState().setIsPlaying(false) }
    window.addEventListener('keydown',onKey)
    document.addEventListener('visibilitychange',onHidden)
    return () => {
      window.removeEventListener('keydown',onKey)
      document.removeEventListener('visibilitychange',onHidden)
    }
  }, [])
}

function Timeline({guided, edit}: {guided:boolean, edit?:()=>void}) {
  const {steps,currentStepIndex:index,setStepIndex,prevStep,nextStep} = useAlgorithmStore()
  const rail = useRef<HTMLDivElement>(null)
  const first = Math.max(0, Math.min(index - 10, steps.length - 21))
  useLayoutEffect(() => {
    const list = rail.current!
    const current = list.querySelector<HTMLElement>('.is-active')!
    if (list.contains(document.activeElement)) {
      current.querySelector('button')?.focus({preventScroll: true})
    }
    const centerStep = () => {
      list.scrollLeft = current.offsetLeft + (current.offsetWidth - list.clientWidth) / 2
    }
    centerStep()
    const observer = new ResizeObserver(centerStep)
    observer.observe(list)
    return () => observer.disconnect()
  }, [index, steps])
  return <section className="panel steps" aria-label="Lesson timeline">
    <div className="steps__head">
      <h2 className="eyebrow">In this lesson</h2>
      <span className="steps__keys"><kbd>←</kbd><kbd>→</kbd></span>
      <span className="step-count">Step {index+1} / {steps.length}</span>
      <Controls edit={edit}/>
    </div>
    <div className="steps__track">
      <button className="steps__arrow" aria-label="Previous step" disabled={!index} onClick={prevStep}><ChevronLeft className="icon"/></button>
      <div ref={rail} className="steps__rail">
        {steps.slice(first, first + 21).map((step, offset) => {
          const i = first + offset
          const name = title(step, guided)
          return <div key={i} className={'steps__item' + (i === index ? ' is-active' : i < index ? ' is-done' : '')}>
            <button aria-current={i === index ? 'step' : undefined} onClick={() => setStepIndex(i)} title={name}>
              <span className="steps__num">{i+1}</span><span className="steps__label" data-label={name}>{name}</span>
            </button>
          </div>
        })}
      </div>
      <button className="steps__arrow" aria-label="Next step" disabled={index === steps.length-1} onClick={nextStep}><ChevronRight className="icon"/></button>
    </div>
    {steps.length > 10 && <input className="step-scrub" type="range" min={1} max={steps.length}
      style={{backgroundSize: `${100 * index / (steps.length - 1)}% 4px, 100% 4px`}}
      value={index+1} onChange={e => setStepIndex(e.currentTarget.valueAsNumber-1)} aria-label="Jump to step"/>}
  </section>
}

function Controls({edit}: {edit?:()=>void}) {
  const {isPlaying,setIsPlaying,speed,setSpeed,resetPlayback} = useAlgorithmStore()
  const speeds = [1600,800,400,200]
  return <div className="playback" role="group" aria-label="Playback controls">
    {edit && <button className="edit-input" onClick={edit}><SlidersHorizontal size={15}/> Edit input</button>}
    <button title="Restart" aria-label="Restart" onClick={resetPlayback}><RotateCcw size={17}/></button>
    <button className="play" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={() => setIsPlaying(!isPlaying)}>
      {isPlaying ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}
    </button>
    <select aria-label="Playback speed" value={speed} onChange={e => setSpeed(Number(e.target.value))}>
      {!speeds.includes(speed) && <option value={speed}>{speed} ms</option>}
      {speeds.map(ms => <option key={ms} value={ms}>{800/ms}×</option>)}
    </select>
  </div>
}

function Code({lines,active}:{lines:string[], active:number}) {
  const block = useRef<HTMLPreElement>(null)
  useLayoutEffect(() => {
    const pre = block.current
    const row = pre?.querySelector<HTMLElement>('.is-focus')
    if (!row || !pre) return
    const reveal = () => {
      if (row.offsetTop < pre.scrollTop || row.offsetTop + row.offsetHeight > pre.scrollTop + pre.clientHeight) {
        pre.scrollTop = row.offsetTop - (pre.clientHeight - row.offsetHeight) / 2
      }
    }
    reveal()
    const observer = new ResizeObserver(reveal)
    observer.observe(pre)
    return () => observer.disconnect()
  }, [active, lines])
  if (!lines.length) return null
  return <section className="card code-panel">
    <div className="code-panel__head"><CodeXml className="icon code-panel__icon"/><h2 className="card__title">Pseudocode</h2></div>
    <pre className={'code' + (active > 0 && active <= lines.length ? ' has-focus' : '')} ref={block}><code>
      {lines.map((line,i) => <span key={i} className={'code__line' + (i+1 === active ? ' is-focus' : '')}>
        <i aria-hidden="true">{i+1}</i><span>{line.split(/(\b(?:procedure|if|then|else|while|function|for|in|do|end|return|break|repeat|until|and|or)\b)/g)
          .map((part,j) => j%2 ? <b key={j} className="tok-kw">{part}</b> : part)}</span>
      </span>)}
    </code></pre>
  </section>
}

export function VisualizerPage({algo, obscured}: {algo: AlgorithmMeta, obscured:boolean}) {
  useLesson(algo.id)
  const [editing, edit] = useState(false)
  const {selectedAlgo, steps, currentStepIndex:index,prevStep,nextStep,sortOrder,setIsPlaying} = useAlgorithmStore()
  useEffect(() => {
    if (obscured) setIsPlaying(false)
  }, [obscured, setIsPlaying])
  const step = steps[index]
  if (!step || selectedAlgo?.id !== algo.id) return null
  const guide = guides[algo.id]
  const chapter = chapters.find(c => c.id === algo.category)!
  const next = lessons[lessons.indexOf(algo) + 1]
  const last = index === steps.length - 1
  const note = guide ? algo.description : insights[algo.id]
  function move(direction: 'back' | 'next') {
    if (direction === 'back') prevStep()
    else nextStep()
    // A phone user can advance from the sticky toolbar while reading the code.
    // Put the updated diagram back in view for this explicit navigation.
    if (window.innerWidth < 800 && window.scrollY > 80) window.scrollTo(0, 0)
  }
  return <div className="learning-desk">
    <main className="card lesson">
      <div className="lesson__head">
        <h1>{algo.name}</h1>
        <div className="trail">
          <div className="trail__text">
            <span className="trail__chapter"><b className="trail__num">{numberLabel(chapter.index)}</b>{chapter.name}</span>
            <span className="trail__lesson eyebrow">Lesson {chapter.lessons.indexOf(algo)+1} of {chapter.lessons.length}</span>
          </div>
          <svg viewBox="0 0 70 52" className="stairs" width={66} aria-hidden="true" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round">
            {[2,1,0].map(i => <g key={i} transform={'translate(' + (3+i*17) + ' ' + (33-i*10) + ')'}>
              <path d="M0 0 16 7 31 0 15 -7Z" fill="var(--paper-raised)"/>
              <path d="M0 0 16 7v9L0 9Z" fill={i===1?'var(--indigo)':'var(--paper)'}/>
              <path d="M16 7 31 0v9l-15 7Z" fill="var(--paper-sunk)"/><path d="M16 7 31 0v9l-15 7Z" fill="url(#lab-fine-lines)"/>
            </g>)}
          </svg>
        </div>
      </div>
      <div className="panel system-view">
        <div className="scene-wrap">
          {guide ? <Tiles frame={guide.steps[index]}/> : <Diagram step={step} algo={algo}/>}
        </div>
      </div>
      <Timeline guided={!!guide} edit={hasInput(algo.id) ? () => {setIsPlaying(false); edit(true)} : undefined}/>
    </main>
    <aside className="rail" aria-label="Walkthrough">
      <section className="card step-card">
        <div className="step-card__head">
          <span className="eyebrow">Step {index+1} / {steps.length}</span>
          <span className="chip chip--tag">{last ? 'Completed' : guide ? 'Example' : index === 0 ? 'Concept' : 'Walkthrough'}</span>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2 className="step-card__title">{title(step, !!guide)}</h2>
          <div className="step-card__body">
            {!index && !guide && <p>{algo.description}</p>}
            <p>{step.description}</p>
          </div>
        </div>
        <div className="note">
          <span className="note__icon">{last ? <Check className="icon"/> : <Lightbulb className="icon"/>}</span>
          <div><span className="eyebrow">{last ? 'Takeaway' : 'Key idea'}</span><p>{note}</p></div>
        </div>
        <div className="step-card__nav">
          <button disabled={!index} className="btn" onClick={() => move('back')}><ArrowLeft className="icon"/> Back</button>
          {last ? <Link className="btn btn--primary" to={next ? lessonPath(next.id) : '/progress'}>
            <span>{next ? 'Next lesson: '+next.name : 'See your progress'}</span><ArrowRight className="icon"/>
          </Link> : <button className="btn btn--primary" onClick={() => move('next')}>
            <span>Next: {title(steps[index+1], !!guide)}</span><ArrowRight className="icon"/>
          </button>}
        </div>
      </section>
      <Code lines={pseudocode(algo.id, sortOrder)} active={step.codeLine}/>
      <section className="card costs">
        <h2 className="card__title"><Clock className="icon"/>Complexity</h2>
        <dl><div><dt>Time</dt><dd>{algo.timeComplexity}</dd></div><div><dt>Space</dt><dd>{algo.spaceComplexity}</dd></div></dl>
        <Link className="challenge-link" to={'/challenges?lesson=' + algo.id}><Trophy size={16}/>Test your understanding <ArrowRight size={15}/></Link>
      </section>
    </aside>
    {editing && <Modal title="Edit input" close={() => edit(false)}>
      <section className="card input-dialog">
        <header><h2>Edit input</h2><button className="tool-btn tool-btn--icon" aria-label="Close" onClick={() => edit(false)}><X size={19}/></button></header>
        <InputPanel onApply={() => edit(false)}/>
      </section>
    </Modal>}
  </div>
}
