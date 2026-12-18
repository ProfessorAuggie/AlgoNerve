import { inMemory, storageKey } from './inputStorage'
export { clearInputs } from './inputStorage'
import { create } from 'zustand'
import type { Step, AlgorithmMeta, TreeNode } from '../algorithms/types'
import { guideSteps } from '../lessons'
import { defaultInputs, graphPresets, hasInput, inputError, inputKind } from '../inputs/config'
import type { Inputs } from '../inputs/config'
import { ALGORITHM_REGISTRY } from '../algorithms/types';

import { generateBubbleSortSteps, generateInsertionSortSteps, generateMergeSortSteps, generateQuickSortSteps, generateHeapSortSteps, generateSelectionSortSteps, generatePigeonholeSortSteps, generateShellSortSteps, generateCountingSortSteps, generateRadixSortSteps, generateBucketSortSteps } from '../algorithms/sorting';
import type { SortOrder } from '../algorithms/sorting';
import {
  generateLinearSearchSteps,
  generateBinarySearchSteps,
  generateTernarySearchSteps,
  generateJumpSearchSteps,
  generateExponentialSearchSteps,
  generateInterpolationSearchSteps,
  generateFibonacciSearchSteps
} from '../algorithms/searching';
import { generateStackSteps, generateQueueSteps, generateLinkedListSteps } from '../algorithms/datastructures';
import { generateBFSSteps, generateDFSSteps, generateDijkstraSteps, generateAStarSteps, generatePrimSteps, generateKruskalSteps } from '../algorithms/graph';
import { generateBSTInsertSteps, generateTraversalSteps, generateAVLSteps } from '../algorithms/tree';
import { generateFibonacciDPSteps, generateLCSSteps, generateEditDistanceSteps, generateKnapsackSteps, generateCoinChangeSteps } from '../algorithms/dp';
import {
  generateFactorialSteps,
  generateHanoiSteps,
  generateFibonacciRecursiveSteps,
  generateSumOfNRecursiveSteps,
  generatePowerFunctionRecursiveSteps
} from '../algorithms/recursion';
import {
  generateNQueensSteps,
  generateSudokuSolverSteps,
  generateRatInAMazeSteps
} from '../algorithms/backtracking';
import {
  generatePostfixEvalSteps,
  generatePrefixEvalSteps,
  generateDequeSteps,
  generateCircularQueueSteps,
  generatePriorityQueueSteps,
  generateDoublyLinkedListSteps,
  generateCircularLinkedListSteps,
  generateLCATreeSteps,
  generateTreeDiameterSteps,
  generateTreeIsomorphismSteps,
  generateTreeSerializeSteps,
  generateSyntaxTreeSteps,
  generateRedBlackTreeSteps,
  generateBTreeSteps,
  generateAdjacencyMatrixSteps,
  generateAdjacencyListSteps,
  generateTopologicalSortSteps,
  generateFenwickTreeSteps
} from '../algorithms/conceptSteps';

interface AlgorithmState extends Inputs {
  selectedAlgo: AlgorithmMeta | null
  steps: Step[]
  currentStepIndex: number
  isPlaying: boolean
  speed: number
  applyInputs: (patch: Partial<Inputs>) => boolean

  // Controls
  selectAlgorithm: (id: string) => void;
  setSteps: (steps: Step[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetPlayback: () => void;
  setIsPlaying: (playing: boolean) => void;
  setSpeed: (speed: number) => void;
  setStepIndex: (index: number) => void;
  
  // Input updating methods
  setInputArray: (arr: number[]) => boolean;
  setGraphData: (data: Inputs['graphData']) => void;
  setGraphStartNode: (node: string) => void;
  setTreeValues: (vals: number[]) => void;
  setDpStrings: (s1: string, s2: string) => void;
  setRecursionN: (n: number) => void;
  setSortOrder: (order: SortOrder) => void;
  
  // Re-generate steps based on selected algorithm and current input configuration
  generateSteps: () => void;

  // Console state
  consoleLogs: Array<{ type: 'input' | 'output' | 'error' | 'system'; text: string }>;
  addConsoleLog: (type: 'input' | 'output' | 'error' | 'system', text: string) => void;
  clearConsoleLogs: () => void;
}

function readInputs(id: string): Inputs {
  const defaults = defaultInputs(id)
  if (!hasInput(id)) return defaults
  try {
    const raw = localStorage.getItem(storageKey(id))
    if (!raw) return defaults
    const saved = JSON.parse(raw)
    const inputs = pickInputs(defaults, saved)
    return inputError(id, inputs) ? defaults : inputs
  } catch {
    return inMemory.get(id) ?? defaults
  }
}

// Select only known fields. Never merge arbitrary localStorage data into the store.
function pickInputs(base: Inputs, patch: Partial<Inputs>): Inputs {
  const graphData = Object.values(graphPresets).find(graph =>
    graph === patch.graphData || JSON.stringify(graph) === JSON.stringify(patch.graphData),
  )
  return {
    inputArray: patch.inputArray ?? base.inputArray,
    treeValues: patch.treeValues ?? base.treeValues,
    graphData: graphData ?? base.graphData,
    graphStartNode: patch.graphStartNode ?? base.graphStartNode,
    graphGoal: patch.graphGoal ?? base.graphGoal,
    dpString1: patch.dpString1 ?? base.dpString1,
    dpString2: patch.dpString2 ?? base.dpString2,
    recursionN: patch.recursionN ?? base.recursionN,
    sortOrder: patch.sortOrder ?? base.sortOrder,
  }
}

function buildSteps(algo: AlgorithmMeta, state: Inputs) {
  let generated: Step[] = []
  switch (algo.id) {
    // Searching
    case 'linear-search':
      generated = generateLinearSearchSteps(state.inputArray, state.recursionN);
      break;
    case 'binary-search':
      generated = generateBinarySearchSteps(state.inputArray, state.recursionN);
      break;
    case 'ternary-search':
      generated = generateTernarySearchSteps(state.inputArray, state.recursionN);
      break;
    case 'jump-search':
      generated = generateJumpSearchSteps(state.inputArray, state.recursionN);
      break;
    case 'exponential-search':
      generated = generateExponentialSearchSteps(state.inputArray, state.recursionN);
      break;
    case 'interpolation-search':
      generated = generateInterpolationSearchSteps(state.inputArray, state.recursionN);
      break;
    case 'fibonacci-search':
      generated = generateFibonacciSearchSteps(state.inputArray, state.recursionN);
      break;

    // Sorting
    case 'bubble-sort':
      generated = generateBubbleSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'selection-sort':
      generated = generateSelectionSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'insertion-sort':
      generated = generateInsertionSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'merge-sort':
      generated = generateMergeSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'quick-sort':
      generated = generateQuickSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'heap-sort':
      generated = generateHeapSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'pigeonhole-sort':
      generated = generatePigeonholeSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'shell-sort':
      generated = generateShellSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'counting-sort':
      generated = generateCountingSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'radix-sort':
      generated = generateRadixSortSteps(state.inputArray, state.sortOrder);
      break;
    case 'bucket-sort':
      generated = generateBucketSortSteps(state.inputArray, state.sortOrder);
      break;

    // Data Structures
    case 'stack-ops':
      generated = generateStackSteps(state.inputArray);
      break;
    case 'queue-ops':
      generated = generateQueueSteps(state.inputArray);
      break;
    case 'singly-linked-list':
      generated = generateLinkedListSteps(state.inputArray);
      break;

    // Graph
    case 'bfs':
      generated = generateBFSSteps(state.graphData, state.graphStartNode);
      break;
    case 'dfs':
      generated = generateDFSSteps(state.graphData, state.graphStartNode);
      break;
    case 'dijkstra':
      generated = generateDijkstraSteps(state.graphData, state.graphStartNode);
      break;
    case 'a-star':
      generated = generateAStarSteps(state.graphData, state.graphStartNode, state.graphGoal);
      break;
    case 'prim':
      generated = generatePrimSteps(state.graphData, state.graphStartNode);
      break;
    case 'kruskal':
      generated = generateKruskalSteps(state.graphData);
      break;

    // Tree
    case 'bst': {
      // Generate steps by performing insertions sequentially, then doing inorder traversal
      let currentRoot: TreeNode | null = null;


      // Build the BST tree step by step
      for (const val of state.treeValues) {
        const insertRes = generateBSTInsertSteps(currentRoot, val);
        currentRoot = insertRes.newRoot;
        generated.push(...insertRes.steps);
      }

      // Add BST default inorder traversal to show after initial build
      generated.push(...generateTraversalSteps(currentRoot, 'inorder'));
      generated.forEach((step, index) => { step.id = index });
      break;
    }
    case 'avl-tree':
      generated = generateAVLSteps(state.treeValues);
      break;

    // DP
    case 'fibonacci-dp':
      generated = generateFibonacciDPSteps(state.recursionN);
      break;
    case 'lcs':
      generated = generateLCSSteps(state.dpString1, state.dpString2);
      break;
    case 'edit-distance':
      generated = generateEditDistanceSteps(state.dpString1, state.dpString2);
      break;
    case 'knapsack-dp':
      generated = generateKnapsackSteps([1, 2, 3], [15, 20, 30], state.recursionN);
      break;
    case 'coin-change-dp':
      generated = generateCoinChangeSteps(state.recursionN);
      break;

    // Recursion
    case 'factorial':
      generated = generateFactorialSteps(state.recursionN);
      break;
    case 'tower-of-hanoi':
      generated = generateHanoiSteps(Math.min(state.recursionN, 6)); // Bounded at 6 max for visual sanity
      break;
    case 'fibonacci-recursive':
      generated = generateFibonacciRecursiveSteps(state.recursionN);
      break;
    case 'sum-of-n-recursive':
      generated = generateSumOfNRecursiveSteps(state.recursionN);
      break;
    case 'power-function-recursive':
      generated = generatePowerFunctionRecursiveSteps(state.recursionN);
      break;

    // Backtracking
    case 'n-queens':
      generated = generateNQueensSteps(Math.min(state.recursionN, 8)); // Bounded at 8 max for board visual sanity
      break;
    case 'sudoku-solver':
      generated = generateSudokuSolverSteps();
      break;
    case 'rat-in-a-maze':
      generated = generateRatInAMazeSteps();
      break;

    // 18 new interactive concept algorithms
    case 'postfix-eval':
      generated = generatePostfixEvalSteps(state.dpString1);
      break;
    case 'prefix-eval':
      generated = generatePrefixEvalSteps(state.dpString1);
      break;
    case 'double-ended-queue':
      generated = generateDequeSteps(state.inputArray);
      break;
    case 'circular-queue':
      generated = generateCircularQueueSteps(state.inputArray);
      break;
    case 'priority-queue':
      generated = generatePriorityQueueSteps(state.inputArray);
      break;
    case 'doubly-linked-list':
      generated = generateDoublyLinkedListSteps(state.inputArray);
      break;
    case 'circular-linked-list':
      generated = generateCircularLinkedListSteps(state.inputArray);
      break;
    case 'lca-tree':
      generated = generateLCATreeSteps(state.treeValues);
      break;
    case 'tree-diameter':
      generated = generateTreeDiameterSteps(state.treeValues);
      break;
    case 'tree-isomorphism':
      generated = generateTreeIsomorphismSteps(state.treeValues);
      break;
    case 'tree-serialize':
      generated = generateTreeSerializeSteps(state.treeValues);
      break;
    case 'syntax-tree':
      generated = generateSyntaxTreeSteps();
      break;
    case 'red-black-tree':
      generated = generateRedBlackTreeSteps(state.treeValues);
      break;
    case 'b-tree':
      generated = generateBTreeSteps();
      break;
    case 'adjacency-matrix':
      generated = generateAdjacencyMatrixSteps(state.graphData);
      break;
    case 'adjacency-list':
      generated = generateAdjacencyListSteps(state.graphData);
      break;
    case 'topological-sort':
      generated = generateTopologicalSortSteps(state.graphData);
      break;
    case 'fenwick-tree':
      generated = generateFenwickTreeSteps(state.inputArray);
      break;

    default:
      generated = guideSteps(algo.id)
  }
  return generated
}

export const useAlgorithmStore = create<AlgorithmState>((set, get) => {
  // One pending tick at most. No delayed speed updates can resume a paused lesson.
  let timer: ReturnType<typeof setTimeout> | undefined
  function stopTimer() {
    clearTimeout(timer)
    timer = undefined
  }

  function scheduleTick() {
    stopTimer()
    const { isPlaying, speed } = get()
    if (!isPlaying) return
    timer = setTimeout(() => {
      const { currentStepIndex, steps } = get()
      const next = currentStepIndex + 1
      set({ currentStepIndex: next, isPlaying: next < steps.length - 1 })
      scheduleTick()
    }, speed)
  }

  return {
    selectedAlgo: ALGORITHM_REGISTRY[0],
    steps: [],
    currentStepIndex: 0,
    isPlaying: false,
    speed: 800,
    ...defaultInputs(ALGORITHM_REGISTRY[0].id),

    // Console state defaults
    consoleLogs: [
      { type: 'system', text: 'Welcome to AlgoNerve Interactive Command Console.' },
      { type: 'system', text: 'Type "help" to display the list of available commands.' }
    ],
    addConsoleLog: (type, text) => set((state) => ({ consoleLogs: [...state.consoleLogs, { type, text }] })),
    clearConsoleLogs: () => set({ consoleLogs: [] }),

    selectAlgorithm: id => {
      stopTimer()
      const selectedAlgo = ALGORITHM_REGISTRY.find(a => a.id === id) ?? ALGORITHM_REGISTRY[0]
      const inputs = readInputs(selectedAlgo.id)
      set({ ...inputs, selectedAlgo, steps: buildSteps(selectedAlgo, inputs), currentStepIndex: 0, isPlaying: false })
    },

    setSteps: steps => {
      stopTimer()
      set({ steps, currentStepIndex: 0, isPlaying: false })
    },
    nextStep: () => get().setStepIndex(get().currentStepIndex + 1),
    prevStep: () => get().setStepIndex(get().currentStepIndex - 1),
    resetPlayback: () => get().setStepIndex(0),

    setIsPlaying: playing => {
      const { currentStepIndex, steps } = get()
      const isPlaying = playing && steps.length > 1
      const restart = isPlaying && currentStepIndex === steps.length - 1
      set({ isPlaying, currentStepIndex: restart ? 0 : currentStepIndex })
      scheduleTick()
    },

    setSpeed: speed => {
      if (!Number.isFinite(speed) || speed <= 0) return
      set({ speed: Math.min(2_147_483_647, Math.max(1, Math.round(speed))) })
      scheduleTick()
    },

    setStepIndex: index => {
      if (!Number.isFinite(index)) return
      stopTimer()
      const bounded = Math.max(0, Math.min(Math.trunc(index), get().steps.length - 1))
      set({ currentStepIndex: bounded, isPlaying: false })
    },

    applyInputs: patch => {
      const state = get()
      const algo = state.selectedAlgo
      if (!algo || !hasInput(algo.id)) return false
      const inputs = pickInputs(state, patch)
      if (inputError(algo.id, inputs)) return false
      stopTimer()
      const steps = buildSteps(algo, inputs)
      try {
        localStorage.setItem(storageKey(algo.id), JSON.stringify(inputs))
      } catch {
        inMemory.set(algo.id, inputs)
      }
      set({ ...inputs, steps, currentStepIndex: 0, isPlaying: false })
      return true
    },

    setInputArray: inputArray => {
      const kind = inputKind(get().selectedAlgo?.id ?? '')
      if (kind !== 'sort' && kind !== 'search' && kind !== 'list') return false
      return get().applyInputs({ inputArray })
    },
    setGraphData: graphData => get().applyInputs({
      graphData, graphStartNode: graphData.nodes[0]?.id, graphGoal: graphData.nodes.at(-1)?.id,
    }),
    setGraphStartNode: graphStartNode => get().applyInputs({ graphStartNode }),
    setTreeValues: treeValues => get().applyInputs({ treeValues }),
    setDpStrings: (dpString1, dpString2) => get().applyInputs({ dpString1, dpString2 }),
    setRecursionN: recursionN => get().applyInputs({ recursionN }),
    setSortOrder: sortOrder => get().applyInputs({ sortOrder }),
    generateSteps: () => {
      const state = get()
      if (state.selectedAlgo) state.setSteps(buildSteps(state.selectedAlgo, state))
    },
  }
})
