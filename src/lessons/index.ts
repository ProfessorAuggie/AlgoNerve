import type { Step } from '../algorithms/types'
import { fundamentals } from './fundamentals'
import { graphs } from './graphs'
import { math } from './math'
import type { Guides } from './types'

export const guides: Guides = { ...fundamentals, ...graphs, ...math }

export function guideSteps(id: string): Step[] {
  const { steps, lines } = guides[id]
  return steps.map(([action, description, rows, focus], index) => ({
    id: index, action, description, codeLine: lines[index], payload: { rows, focus }
  }))
}
