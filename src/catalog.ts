import { ALGORITHM_REGISTRY as lessons, type AlgorithmCategory } from './algorithms/types'

const names: Record<AlgorithmCategory, string> = {
  'searching': 'Searching',
  'sorting': 'Sorting',
  'recursion': 'Recursion',
  'backtracking': 'Backtracking',
  'stack': 'Stack',
  'queue-deque': 'Queue & Deque',
  'linkedlist': 'Linked List',
  'binarytrees': 'Binary Trees',
  'bst': 'BSTs',
  'balancedtrees': 'Balanced Trees',
  'heap': 'Heaps & Priority Queues',
  'trie': 'Tries',
  'hashing': 'Hashing',
  'graphtraversal': 'Graph Traversal',
  'shortestpath': 'Shortest Path',
  'mst': 'Minimum Spanning Tree',
  'topological': 'Topological Sort',
  'connectivity': 'Graph Connectivity',
  'cycledetection': 'Cycle Detection',
  'dp': 'Dynamic Programming',
  'greedy': 'Greedy Algorithms',
  'divideandconquer': 'Divide & Conquer',
  'strings': 'String Algorithms',
  'bitmanipulation': 'Bit Manipulation',
  'numbertheory': 'Number Theory',
  'matrix': 'Matrix',
  'geometry': 'Computational Geometry',
  'networkflow': 'Network Flow',
  'segmenttrees': 'Segment & Fenwick Trees',
  'advancedgraph': 'Advanced Graph',
  'randomized': 'Randomized',
  'parallel': 'Parallel & Distributed',
  'ml': 'Machine Learning',
}

export const chapters = (Object.keys(names) as AlgorithmCategory[]).map((id, index) => ({
  id, name: names[id], index,
  lessons: lessons.filter(lesson => lesson.category === id),
}))
export const byId = new Map(lessons.map(lesson => [lesson.id, lesson]))
export const numberLabel = (index: number) => String(index + 1).padStart(2, '0')
export const lessonPath = (id: string) => '/visualize/' + id
export { lessons }
