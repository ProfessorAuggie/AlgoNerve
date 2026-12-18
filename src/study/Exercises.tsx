import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, Trophy, X } from 'lucide-react'
import { byId, chapters, lessonPath, lessons } from '../catalog'
import type { AlgorithmMeta } from '../algorithms/types'
import { guides } from '../lessons'
import { Tiles } from '../Tiles'
import { recordRound, scoreQuiz, useProgress } from '../progress'
import { interactiveExamples } from './quizzes'
import { ChapterSelect } from './ChapterSelect'

function shuffle<T>(items: T[]) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// A problem and a particular implementation can describe the same input.
// Keep these out of one another's choices when asking for identification.
const overlapping = [
  ['topological-sort', 'topological-kahn', 'topological-dfs'],
  ['strongly-connected-components', 'tarjan', 'kosaraju'],
  ['union-find', 'dsu-ops'],
  ['detect-cycle-linked-list', 'cycle-floyd'],
  ['double-ended-queue', 'deque-operations'],
  ['binary-search', 'binary-search-recursive'],
  ['ford-fulkerson', 'edmonds-karp', 'dinics'],
  ['hash-rabin-karp', 'hash-rolling-hash'],
]

function identify(lesson: AlgorithmMeta) {
  const { name, id, category } = lesson
  const near = chapters.find(c => c.id === category)!.lessons
  const avoid = overlapping.find(group => group.includes(id)) ?? [id]
  const pool = [...shuffle(near), ...shuffle(lessons.filter(a => a.category !== category))]
  const choices = pool.filter(a => !avoid.includes(a.id)).slice(0, 3).map(a => a.name)
  return shuffle([name, ...choices])
}

function question(lesson: AlgorithmMeta, challenge: boolean) {
  const { id, name } = lesson
  const example = interactiveExamples[id]
  const guide = guides[id]
  const frame = example?.frame ?? guide.steps[0]
  const [prompt, answer, b, c, why] = example?.quiz ?? guide.quiz
  const clue = example ? frame[1] : lesson.description
  const title = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig')
  return {
    lesson, frame,
    prompt: challenge ? prompt : 'Which lesson is this from?',
    clue: challenge ? frame[1] : clue.replace(title, '____'),
    worked: challenge && !!guide,
    choices: challenge ? shuffle([answer, b, c]) : identify(lesson),
    correct: challenge ? answer : name,
    feedback: challenge ? why : (guide?.steps[1][1] ?? lesson.description),
  }
}

function makeRound(challenge: boolean, chapter: string, start?: AlgorithmMeta) {
  const pool = chapters.find(c => c.id === chapter)?.lessons ?? lessons
  const round = shuffle(pool.filter(lesson => lesson !== start))
  if (start) round.unshift(start)
  return round.slice(0, 5).map(lesson => question(lesson, challenge))
}

type Props = { section: 'practice' | 'challenges'; chapter: string; start: string }

export function Exercises({ section, chapter, start }: Props) {
  const { rounds } = useProgress()
  const challenge = section === 'challenges'
  const initial = byId.get(start)
  const [group, setGroup] = useState(initial?.category ?? chapter)
  const [round, setRound] = useState(() => makeRound(challenge, group, initial))
  const [index, setIndex] = useState(0)
  const [selection, setSelection] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const answer = useRef<HTMLDivElement>(null)
  const advance = useRef<HTMLButtonElement>(null)
  const key = section + ':' + (group || 'all')
  const best = rounds[key]
  const last = index + 1 === round.length
  const current = round[index]
  const { lesson, prompt, frame, clue, choices, correct, feedback, worked } = current
  const answered = selection !== null
  const won = selection === correct
  const result = score + Number(won)

  function choose(choice: string) {
    if (answered) return
    const right = choice === correct
    setSelection(choice)
    scoreQuiz(challenge ? lesson.id : 'practice:' + lesson.id, right)
    if (last) recordRound(key, score + Number(right), round.length)
    requestAnimationFrame(() => {
      advance.current?.focus({ preventScroll: true })
      answer.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  function next(retry = false, chapterId = group) {
    const restart = retry || last || chapterId !== group
    if (restart) {
      setRound(retry
        ? round.map(item => ({ ...item, choices: shuffle(item.choices) }))
        : makeRound(challenge, chapterId))
    }
    setGroup(chapterId)
    setScore(restart ? 0 : result)
    setIndex(restart ? 0 : index + 1)
    setSelection(null)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  return <>
    <div className="exercise-tools">
      <ChapterSelect className="btn" value={group} onChange={id => next(false, id)} />
      {best && <span className="exercise-best"><Trophy className="icon" />Best score <b>{best.best} / {best.total}</b></span>}
    </div>
    <section className="card exercise">
      <div className="exercise-header">
        <span className="chip chip--tag">{index + 1} / {round.length}</span>
        <span className="eyebrow">Score <b>{result} / {round.length}</b></span>
      </div>
      <h2 tabIndex={-1} ref={heading}>{challenge ? lesson.name : prompt}</h2>
      <div className="exercise-example">
        <div className="panel system-view">
          <div className="system-view__stage">
            <Tiles frame={frame} />
          </div>
        </div>
        <div className="exercise-clue">
          {challenge && <span className="eyebrow">{worked ? 'Lesson example' : 'How it works'}</span>}
          <p>{clue}</p>
          {challenge && <h3>{prompt}</h3>}
        </div>
      </div>
      <div className={'exercise-choices' + (challenge ? ' exercise-choices--three' : '')}>
        {choices.map((choice, i) =>
          <button key={choice} disabled={answered} onClick={() => choose(choice)}
            className={!answered ? '' : choice === correct ? 'is-correct' : choice === selection ? 'is-wrong' : ''}>
            <span aria-hidden="true">{'ABCD'[i]}</span>
            <b>{choice}</b>
          </button>)}
      </div>
      <div ref={answer} className="exercise-answer" role="status">{answered && <>
        <strong>{won ? <Check className="icon" /> : <X className="icon" />}{won ? 'Correct' : 'Incorrect'} · {correct}</strong>
        <p>{feedback}</p>
        {last && <p className="eyebrow">Round complete · Score {result} / {round.length}</p>}
        <div className="exercise-actions">
          <Link to={lessonPath(lesson.id)}><BookOpen className="icon" />{lesson.name}</Link>
          {last && <button className="btn" onClick={() => next(true)}>Try again</button>}
          <button className="btn btn--primary" ref={advance} onClick={() => next()}>
            {last ? 'New round' : 'Next'}<ArrowRight className="icon" />
          </button>
        </div>
      </>}</div>
    </section>
  </>
}
