import { ALGORITHM_REGISTRY } from '../algorithms/types'
import type { Inputs } from '../inputs/config'

export const storageKey = (id: string) => `algonerve:inputs:${id}`
export const inMemory = new Map<string, Inputs>()

export function clearInputs() {
  inMemory.clear()
  try {
    for (const { id } of ALGORITHM_REGISTRY) localStorage.removeItem(storageKey(id))
  } catch {
    // Storage can be disabled in private browsing.
  }
}
