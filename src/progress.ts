import { useSyncExternalStore } from 'react'
import { byId } from './catalog'
import { clearInputs } from './store/inputStorage'

type Progress = {
  last: string | null
  positions: Record<string, number>
  completed: Record<string, string>
  quizzes: Record<string, boolean>
  rounds: Record<string, { best: number, total: number, count: number }>
}
const empty: Progress = { last: null, positions: {}, completed: {}, quizzes: {}, rounds: {} }
const key = 'algonerve:progress:v1'
function readProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (!saved) return empty
    const progress: Progress = { ...empty, ...saved }
    if (!(['positions', 'completed', 'quizzes', 'rounds'] as const).every(k =>
      progress[k] && typeof progress[k] === 'object' && !Array.isArray(progress[k])
    )) return empty
    if (!progress.last || !byId.has(progress.last)) progress.last = null
    for (const [id, step] of Object.entries(progress.positions)) {
      if (!byId.has(id) || !Number.isSafeInteger(step) || step < 0) delete progress.positions[id]
    }
    for (const [id, day] of Object.entries(progress.completed)) {
      if (!byId.has(id) || typeof day !== 'string' || Number.isNaN(Date.parse(day))) delete progress.completed[id]
    }
    for (const [key, value] of Object.entries(progress.rounds)) {
      if (!value || !Number.isSafeInteger(value.best) || !Number.isSafeInteger(value.total)
        || !Number.isSafeInteger(value.count) || value.count < 1 || value.total < 1
        || value.best < 0 || value.best > value.total) delete progress.rounds[key]
    }
    return progress
  } catch { return empty }
}

let current = readProgress()
const listeners = new Set<() => void>()
function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}
export const getProgress = () => current
export function useProgress() {
  return useSyncExternalStore(subscribe, getProgress)
}

function publish(progress: Progress) {
  current = progress
  listeners.forEach(fn => fn())
}
function save(update: Partial<Progress>) {
  const next = { ...current, ...update }
  try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Session-only progress. */ }
  publish(next)
}
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) publish(readProgress())
})
export function recordStep(id: string, index: number, total: number) {
  if (!total || index < 0 || index >= total) return
  const finished = index === total - 1 && !current.completed[id]
  if (!finished && current.last === id && current.positions[id] === index) return
  save({
    last: id, positions: { ...current.positions, [id]: index },
    completed: finished ? { ...current.completed, [id]: new Date().toISOString() } : current.completed,
  })
}
export function scoreQuiz(id: string, correct: boolean) {
  save({ quizzes: { ...current.quizzes, [id]: correct } })
}
export function recordRound(key: string, score: number, total: number) {
  const old = current.rounds[key]
  const round = { best: Math.max(score, old?.best ?? 0), count: (old?.count ?? 0) + 1, total }
  save({ rounds: { ...current.rounds, [key]: round } })
}
export function resetProgress() {
  clearInputs()
  save(empty)
}
