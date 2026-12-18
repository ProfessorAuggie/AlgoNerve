import type { AlgorithmMeta, Step } from '../algorithms/types'
import { ChessboardView } from './ChessboardView'
import { DPView } from './DPView'
import { GraphView } from './GraphView'
import { ListStructureView } from './ListStructureView'
import { RecursionView } from './RecursionView'
import { SortingView } from './SortingView'
import { TreeView } from './TreeView'

// Dispatch by snapshot shape. A graph lesson can, for example, construct a
// matrix or a neighbor list instead of walking a node-and-edge diagram.
export function Diagram({ step, algo }: { step: Step, algo: AlgorithmMeta }) {
  const { payload } = step
  if ('array' in payload) return <SortingView step={step} searching={algo.category === 'searching'} fenwick={algo.id === 'fenwick-tree'} />
  if ('table' in payload) return <DPView step={step} id={algo.id} />
  if ('grid' in payload) return <ChessboardView step={step} id={algo.id} />
  if ('elements' in payload) return <ListStructureView step={step} id={algo.id} />
  if ('graph' in payload) return <GraphView step={step} id={algo.id} />
  if ('root' in payload) return <TreeView step={step} id={algo.id} />
  if ('callStack' in payload) return <RecursionView step={step} />
  return null
}
