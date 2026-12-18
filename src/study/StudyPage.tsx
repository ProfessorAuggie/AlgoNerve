import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ChartColumn, CodeXml, FileText, RotateCcw, TriangleAlert, Trophy } from 'lucide-react'
import { chapters, lessonPath, lessons } from '../catalog'
import { resetProgress, useProgress } from '../progress'
import { Exercises } from './Exercises'
import { Library } from './Library'
import './exercises.css'
import './progress.css'

const sections = {
  practice: { name: 'Practice', icon: CodeXml },
  cheatsheets: { name: 'Cheatsheets', icon: FileText },
  challenges: { name: 'Challenges', icon: Trophy },
  progress: { name: 'Progress', icon: ChartColumn },
}

function Reset({ onReset }: { onReset: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <>
    <button className="btn progress-reset" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <RotateCcw className="icon" />Reset progress
    </button>
    <dialog className="progress-dialog" ref={dialog} aria-labelledby="reset-title" aria-describedby="reset-body">
      <h2 id="reset-title"><TriangleAlert className="icon" />Reset all progress?</h2>
      <p id="reset-body">This clears completed lessons, saved steps and inputs, activity, and quiz scores in this browser. Your theme stays the same. This cannot be undone.</p>
      <div>
        <button className="btn" onClick={() => dialog.current?.close()}>Cancel</button>
        <button className="btn btn--primary" onClick={() => {
          dialog.current?.close()
          resetProgress()
          onReset()
        }}>Reset progress</button>
      </div>
    </dialog>
  </>
}

export function StudyPage({ section }: { section: keyof typeof sections }) {
  const { icon: Icon, name } = sections[section]
  const { last } = useProgress()
  const [params] = useSearchParams()
  const [resets, setResets] = useState(0)
  const start = params.get('lesson') ?? ''
  const chapter = chapters.find(c => c.id === params.get('chapter'))?.id ?? ''
  const exercises = section === 'practice' || section === 'challenges'

  return <main className="study" key={section}>
    <div className="study__inner">
      <header className="study__head">
        <h1><Icon className="icon" />{name}</h1>
        {section === 'progress' && <Reset onReset={() => setResets(n => n + 1)} />}
        <Link className="btn study__resume" aria-label="Learn" to={lessonPath(last ?? lessons[0].id)}>
          <BookOpen className="icon" /><span>Learn</span>
        </Link>
      </header>
      {exercises
        ? <Exercises key={section + chapter + start} section={section} chapter={chapter} start={start} />
        : <Library key={section + chapter + resets} progress={section === 'progress'} initialChapter={chapter} />}
    </div>
  </main>
}
