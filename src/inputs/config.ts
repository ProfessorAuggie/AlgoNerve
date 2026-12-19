import type { SortOrder } from '../algorithms/sorting'

function graph(labels: string, edges: [string, string, number][]) {
  return {
    nodes: Array.from(labels, id => ({ id })),
    edges: edges.map(([source, target, weight]) => ({ source, target, weight })),
    directed: false,
    weighted: true,
  }
}

export const graphPresets = {
  Mesh: graph('ABCDEF', [
    ['A', 'B', 4], ['A', 'C', 2], ['B', 'D', 5], ['C', 'D', 8],
    ['C', 'E', 10], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3],
  ]),
  Chain: graph('ABCDE', [['A', 'B', 1], ['B', 'C', 2], ['C', 'D', 3], ['D', 'E', 4]]),
  Ring: graph('ABCD', [['A', 'B', 2], ['B', 'C', 3], ['C', 'D', 4], ['D', 'A', 5]]),
}

export type Inputs = {
  inputArray: number[]
  graphData: typeof graphPresets.Mesh
  graphStartNode: string
  graphGoal: string
  treeValues: number[]
  dpString1: string
  dpString2: string
  recursionN: number
  sortOrder: SortOrder
}

const searches = new Set([
  'linear-search', 'binary-search', 'ternary-search', 'jump-search',
  'exponential-search', 'interpolation-search', 'fibonacci-search',
])
const sorts = new Set([
  'bubble-sort', 'selection-sort', 'insertion-sort', 'merge-sort', 'quick-sort',
  'heap-sort', 'pigeonhole-sort', 'shell-sort', 'counting-sort', 'radix-sort', 'bucket-sort',
])
const graphs = new Set([
  'bfs', 'dfs', 'dijkstra', 'a-star', 'prim', 'kruskal',
  'adjacency-matrix', 'adjacency-list', 'topological-sort',
])
export const usesStart = (id: string) => ['bfs', 'dfs', 'dijkstra', 'a-star', 'prim'].includes(id)
const lists = new Set([
  'stack-ops', 'queue-ops', 'singly-linked-list', 'double-ended-queue', 'circular-queue',
  'priority-queue', 'doubly-linked-list', 'circular-linked-list', 'fenwick-tree',
])

// Minimum, maximum, starting value and field label for scalar inputs.
export const numericFields: Record<string, [number, number, number, string]> = {
  factorial: [0, 8, 4, 'Value of n'],
  'tower-of-hanoi': [1, 6, 3, 'Number of disks'],
  'fibonacci-dp': [0, 12, 6, 'Value of n'],
  'fibonacci-recursive': [0, 8, 4, 'Value of n'],
  'sum-of-n-recursive': [1, 8, 5, 'Value of n'],
  'power-function-recursive': [0, 12, 5, 'Exponent'],
  'n-queens': [4, 8, 4, 'Board size'],
  'knapsack-dp': [1, 10, 5, 'Weight limit'],
  'coin-change-dp': [1, 10, 6, 'Target amount'],
}

export function inputKind(id: string) {
  if (searches.has(id)) return 'search'
  if (sorts.has(id)) return 'sort'
  if (lists.has(id)) return 'list'
  if (graphs.has(id)) return 'graph'
  if (id === 'bst' || id === 'avl-tree') return 'tree'
  if (id === 'lcs' || id === 'edit-distance') return 'strings'
  if (id === 'prefix-eval' || id === 'postfix-eval') return 'expression'
  if (Object.hasOwn(numericFields, id)) return 'number'
  return null
}

export const hasInput = (id: string) => inputKind(id) !== null

export function arrayLimits(id: string): [number, number] {
  if (id === 'circular-queue') return [4, 4]
  if (id === 'double-ended-queue') return [3, 3]
  if (id === 'fenwick-tree') return [3, 10]
  if (inputKind(id) === 'list') return [3, 7]
  if (inputKind(id) === 'tree') return [3, 10]
  return [3, 15]
}

export function defaultInputs(id: string): Inputs {
  const kind = inputKind(id)
  let inputArray = [29, 10, 14, 37, 13, 22, 8]
  if (kind === 'search' && id !== 'linear-search') inputArray.sort((a, b) => a - b)
  if (kind === 'list') inputArray = [12, 5, 9, 3].slice(0, arrayLimits(id)[1])
  if (id === 'fenwick-tree') inputArray = [3, 2, 1, 6, 5]
  return {
    inputArray,
    graphData: graphPresets.Mesh,
    graphStartNode: 'A',
    graphGoal: 'F',
    treeValues: id === 'avl-tree' ? [30, 20, 10, 25, 28] : [40, 20, 60, 10, 30, 50, 70],
    dpString1: id === 'postfix-eval' ? '3 4 + 2 *' : id === 'prefix-eval' ? '* + 3 4 2' : 'ABCD',
    dpString2: 'BACD',
    recursionN: kind === 'search' ? 22 : numericFields[id]?.[2] ?? 4,
    sortOrder: 'asc',
  }
}

function expressionError(text: string, prefix: boolean) {
  const tokens = text.trim().split(/\s+/)
  if (tokens.length < 3 || tokens.length > 13) return 'Use 3 to 13 space-separated numbers and operators.'
  const stack: number[] = []
  for (const token of prefix ? tokens.reverse() : tokens) {
    if (/^-?\d{1,2}$/.test(token)) {
      stack.push(Number(token))
      continue
    }
    if (!['+', '-', '*', '/'].includes(token)) return 'Use integers from −99 to 99 and the operators +, −, * and /.'
    if (stack.length < 2) return 'Each operator needs two operands. Check the order.'
    const first = stack.pop()!
    const second = stack.pop()!
    const [a, b] = prefix ? [first, second] : [second, first]
    if (token === '/' && b === 0) return 'This expression divides by zero.'
    const result = token === '+' ? a + b : token === '-' ? a - b : token === '*' ? a * b : Math.floor(a / b)
    if (Math.abs(result) > 9999) return 'Choose smaller operands so each result fits in four digits.'
    stack.push(result)
  }
  return stack.length === 1 ? '' : 'An operator is missing. The expression must give one result.'
}

function whole(n: number, min: number, max: number) {
  return Number.isInteger(n) && n >= min && n <= max
}

// UI, console and persisted inputs use the same constraints before generation.
export function inputError(id: string, values: Inputs): string {
  const kind = inputKind(id)
  if (kind === 'number') {
    const [min, max] = numericFields[id]
    if (!whole(values.recursionN, min, max)) return `Enter a whole number from ${min} to ${max}.`
  }
  if (kind === 'search' && !Number.isSafeInteger(values.recursionN)) return 'Enter a whole number as the target.'
  if (kind === 'sort' && !['asc', 'desc'].includes(values.sortOrder)) return 'Select a sort order.'
  if (kind === 'search' || kind === 'sort' || kind === 'tree' || kind === 'list') {
    const array = kind === 'tree' ? values.treeValues : values.inputArray
    const [min, max] = arrayLimits(id)
    const limit = kind === 'tree' ? 99 : 100
    if (!Array.isArray(array) || !whole(array.length, min, max))
      return `Enter ${min === max ? 'exactly ' + min : min + ' to ' + max} values.`
    if (array.some(n => !whole(n, 1, limit))) return `Use whole numbers from 1 to ${limit}.`
    if (kind === 'tree' && new Set(array).size !== array.length) return 'Use distinct keys for the tree.'
  }
  if (kind === 'strings' && ![values.dpString1, values.dpString2].every(
    s => typeof s === 'string' && /^[^\s\uD800-\uDFFF]{1,7}$/.test(s),
  )) return 'Enter 1 to 7 characters for each string without spaces or emoji.'
  if (kind === 'expression') {
    if (typeof values.dpString1 !== 'string' || values.dpString1.length > 64) return 'Use an expression of up to 64 characters.'
    return expressionError(values.dpString1, id === 'prefix-eval')
  }
  if (kind === 'graph') {
    const graph = values.graphData
    if (!Object.values(graphPresets).includes(graph)) return 'Choose a graph preset.'
    if (!graph.nodes.some(n => n.id === values.graphStartNode)) return 'Choose a start node.'
    if (id === 'a-star' && !graph.nodes.some(n => n.id === values.graphGoal)) return 'Choose a goal node.'
  }
  return ''
}
