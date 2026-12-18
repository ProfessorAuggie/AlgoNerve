import type { Step, TreeNode, TreePayload } from '../algorithms/types'
import { Canvas, LabelBox, Move, Row } from './Pieces'
import type { Tone } from './Pieces'
import { Vertex } from './GraphView'

function arrange(root: TreeNode | null, height: number) {
  type Vertex = { x: number, y: number, node: TreeNode, depth: number }
  const nodes: Vertex[] = []
  const edges: [Vertex, Vertex][] = []

  // Horizontal rank in an inorder traversal prevents overlaps, even on
  // trees with only one child per level.
  function walk(node?: TreeNode | null, depth = 0, parent?: Vertex) {
    if (!node) return
    const vertex = { node, depth, x: 0, y: 0 }
    walk(node.left, depth + 1, vertex)
    nodes.push(vertex)
    walk(node.right, depth + 1, vertex)
    if (parent) edges.push([parent, vertex])
  }
  walk(root)
  const bottom = Math.max(1, ...nodes.map(n => n.depth))
  const stride = Math.min(112, 520 / Math.max(1, nodes.length - 1))
  const rise = Math.min(112, (height - 96) / bottom)
  nodes.forEach((vertex, i) => {
    vertex.x = 310 + (i - (nodes.length - 1) / 2) * stride
    vertex.y = height / 2 + (vertex.depth - (nodes.length > 1 ? bottom : 0) / 2) * rise
  })
  const radius = Math.min(31, Math.hypot(rise, stride) / 2 - 7)
  return { nodes, edges, radius }
}

export function TreeView({ step, id }: { step: Step, id: string }) {
  const { root, current, visited, result, callStack, comparing } = step.payload as TreePayload
  const { nodes, edges, radius } = arrange(root, callStack ? 298 : 348)
  return (
    <Canvas title={step.description}>
      {!root && <LabelBox x={310} y={200} text="Empty tree" />}
      {edges.map(([parent, child]) => (
        <line key={child.node.id} x1={parent.x} y1={parent.y} x2={child.x} y2={child.y}
          stroke={child.node.id === current ? 'var(--coral-deep)' : 'currentColor'} strokeWidth={3} />
      ))}
      {nodes.map(({ node, x, y }) => {
        const active = node.id === current
        const tone: Tone = node.color === 'RED' ? 'hot' : node.color === 'BLACK' ? 'filled' :
          active ? 'hot' : node.id === comparing ? 'tinted' : visited?.includes(node.id) ? 'filled' : ''
        const keys = id === 'b-tree' && node.balance !== undefined && node.balance !== node.value
        return (
          <Move key={node.id} x={x} y={y} tone={tone}>
            {keys ? <LabelBox x={0} y={0} text={`${node.value} | ${node.balance}`} tone={tone} /> :
              <Vertex text={node.operator ?? String(node.value)} radius={radius} active={active} />}
          </Move>
        )
      })}
      {callStack && <Row name="Call stack" values={callStack.map(call => call.replace(/^traverse\((\d+)\)$/, '$1'))} y={318} />}
      {result && <Row name="Output" values={result} y={368} />}
    </Canvas>
  )
}
