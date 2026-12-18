import type { useProgress } from '../progress'

export const statusLabels = {
  done: 'Completed',
  started: 'In progress',
  remaining: 'Not started',
}
export type Status = keyof typeof statusLabels
export type Progress = ReturnType<typeof useProgress>

export function statusOf(id: string, progress: Progress): Status {
  if (progress.completed[id]) return 'done'
  return progress.positions[id] === undefined ? 'remaining' : 'started'
}
