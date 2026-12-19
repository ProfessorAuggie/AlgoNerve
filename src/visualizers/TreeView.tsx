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

// Show the same pre-order encoding the accompanying pseudocode produces.
// Missing children must be included to make the shape reconstructible.
function encode(node?: TreeNode | null): string {
  return node ? [node.value, encode(node.left), encode(node.right)].join(',') : '#'
}

export function TreeView({ step, id }: { step: Step, id: string }) {
  const { root, current, visited, result, callStack, comparing } = step.payload as TreePayload
  const { nodes, edges, radius } = arrange(root, callStack ? 298 : 348)
  const pair = id === 'tree-isomorphism'
  const serialized = id === 'tree-serialize' && step.action === 'done'
  const output = pair && result ? [result[0] ? 'Matching trees' : 'Different trees'] :
    serialized ? [encode(root)] : result
  // Show both sides of the isomorphism check and highlight the corresponding
  // keys together. Reflect coordinates only, leaving the labels readable.
  const drawTree = (mirror: boolean) => {
    const project = (x: number) => pair ? mirror ? 465 - (x - 310) * .87 : 155 + (x - 310) * .87 : x
    return <>
      {pair && <text x={mirror ? 465 : 155} y={45} className="caption">{mirror ? 'Tree B' : 'Tree A'}</text>}
      {edges.map(([parent, child]) => (
        <line key={child.node.id} x1={project(parent.x)} y1={parent.y} x2={project(child.x)} y2={child.y}
          stroke={child.node.id === current ? 'var(--indigo-deep)' : 'currentColor'} strokeWidth={3} />
      ))}
      {nodes.map(({ node, x, y }) => {
        const active = node.id === current
        const tone: Tone = active ? 'hot' : node.id === comparing ? 'tinted' : visited?.includes(node.id) ? 'filled' : ''
        const keys = id === 'b-tree' && node.balance !== undefined && node.balance !== node.value
        return (
          <Move key={node.id} x={project(x)} y={y} tone={tone}>
            {keys ? <LabelBox x={0} y={0} text={`${node.value} | ${node.balance}`} tone={tone} /> :
              <Vertex text={node.operator ?? String(node.value)} radius={radius} active={active} color={node.color} />}
            {node.color && <text y={radius + 30} className="caption">{node.color === 'RED' ? 'Red' : 'Black'}</text>}
          </Move>
        )
      })}
    </>
  }
  return (
    <Canvas title={step.description}>
      {!root && <LabelBox x={310} y={200} text="Empty tree" />}
      {drawTree(false)}
      {pair && drawTree(true)}
      {callStack && <Row name="Call stack" values={callStack.map(call => call.replace(/^traverse\((\d+)\)$/, '$1'))} y={318} />}
      {output && <Row name={serialized ? 'Encoded' : 'Output'} values={output} y={368} />}
    </Canvas>
  )
}
