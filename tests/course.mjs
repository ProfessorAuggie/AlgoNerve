// Exercise the actual store and React diagrams without launching a browser.
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})

try {
  const load = path => server.ssrLoadModule('/src/' + path)
  const { chapters, lessons } = await load('catalog.ts')
  const { guides } = await load('lessons')
  const { insights } = await load('lessons/insights.ts')
  const { interactiveExamples } = await load('study/quizzes.ts')
  const { pseudocode } = await load('code.ts')
  const { Diagram } = await load('visualizers/Diagram.tsx')
  const { Tiles } = await load('Tiles.tsx')
  const { useAlgorithmStore, clearInputs } = await load('store/algorithmStore.ts')
  const { graphPresets, hasInput, inputKind, defaultInputs, inputError } = await load('inputs/config.ts')
  const state = useAlgorithmStore.getState

  function select(id) {
    state().selectAlgorithm(id)
    assert.equal(state().selectedAlgo.id, id)
    assert.equal(state().currentStepIndex, 0)
    assert.equal(state().isPlaying, false)
    return state().steps
  }

  function checkFrame(frame, where) {
    const [, explanation, rows, focus = {}] = frame
    assert.ok(explanation.trim(), where)
    assert.ok(Object.keys(rows).length, where)
    for (const [row, indices] of Object.entries(focus)) {
      assert.ok(Object.hasOwn(rows, row), where + ' unknown row ' + row)
      for (const i of indices) {
        assert.ok(Number.isInteger(i) && i >= 0 && i < rows[row].length, where + ' invalid focus ' + row + '[' + i + ']')
      }
    }
  }

  function checkDiagram(element, where) {
    const svg = renderToStaticMarkup(element)
    assert.match(svg, /<svg[^>]*role="img"/, where + ' missing diagram')
    assert.doesNotMatch(svg, /\b(?:NaN|undefined)\b/, where + ' invalid diagram values')
  }

  const ids = lessons.map(l => l.id)
  assert.equal(chapters.length, 33)
  assert.equal(ids.length, 212)
  assert.equal(new Set(ids).size, ids.length, 'Duplicate lesson IDs')
  assert.deepEqual(chapters.flatMap(c => c.lessons.map(l => l.id)), ids, 'Navigation order differs from catalog')
  let count = 0
  for (const algo of lessons) {
    const { id } = algo
    const steps = select(id)
    const guide = guides[id]
    const exercise = interactiveExamples[id]
    assert.ok(steps.length >= 2, id + ' needs a walkthrough')
    assert.equal(inputError(id, defaultInputs(id)), '', id)
    const lines = pseudocode(id)
    assert.ok(lines.length > 1, id + ' missing pseudocode')
    if (guide) {
      assert.equal(hasInput(id), false, id + ' cannot edit a fixed example')
      assert.equal(steps.length, guide.steps.length, id)
      assert.equal(guide.lines.length, steps.length, id + " missing guided code mapping")
    } else {
      assert.ok(insights[id]?.trim(), id + ' missing takeaway')
      assert.ok(exercise, id + ' missing practice question')
      checkFrame(exercise.frame, id + ' practice')
      checkDiagram(createElement(Tiles, { frame: exercise.frame }), id + ' practice')
    }
    const quiz = (exercise ?? guide).quiz
    assert.equal(quiz.length, 5, id + ' incomplete quiz')
    assert.ok(quiz.every(part => part.trim()), id + ' empty quiz field')
    assert.equal(new Set(quiz.slice(1, 4)).size, 3, id + ' duplicate answers')
    for (const [index, step] of steps.entries()) {
      const where = id + ' step ' + (index + 1)
      assert.ok(step.description.trim() && step.action.trim(), where)
      assert.ok(Number.isInteger(step.codeLine) && lines[step.codeLine - 1]?.trim(),
        where + ' invalid pseudocode line ' + step.codeLine)
      if (guide) {
        const frame = guide.steps[index]
        checkFrame(frame, where)
        checkDiagram(createElement(Tiles, { frame }), where)
      } else {
        checkDiagram(createElement(Diagram, { step, algo }), where)
      }
      count++
    }
  }
  console.log('Checked ' + ids.length + ' lessons and quizzes, including ' + count + ' rendered steps.')

  const values = [9, 1, 3, 3, 100, 2]
  for (const id of ids.filter(id => inputKind(id) === 'sort')) {
    select(id)
    for (const sortOrder of ['asc', 'desc']) {
      assert.ok(state().applyInputs({ inputArray: [...values], sortOrder }), id)
      const steps = state().steps
      assert.deepEqual(steps[0].payload.array, values, id + ' mutated first frame')
      const sorted = [...values].sort((a, b) => sortOrder === 'asc' ? a - b : b - a)
      assert.deepEqual(steps.at(-1).payload.array, sorted, id + ' ' + sortOrder)
    }
  }
  for (const id of ids.filter(id => inputKind(id) === 'search')) {
    select(id)
    for (const target of [1, 3, 9, 100, 6, 101]) {
      assert.ok(state().applyInputs({ inputArray: [...values], recursionN: target }), id)
      const { steps } = state()
      const found = steps.find(s => s.action === 'found')
      assert.equal(Boolean(found), values.includes(target), id + ' target ' + target)
      if (found) {
        const { array, sorted } = steps.at(-1).payload
        assert.equal(array[sorted[0]], target, id + ' returned wrong index')
      }
    }
  }
  select('interpolation-search')
  assert.ok(state().applyInputs({ inputArray: [3, 3, 3], recursionN: 3 }))
  assert.ok(state().steps.some(step => step.action === 'found'), 'Constant range must avoid division by zero')
  console.log('Checked both sort orders, duplicates, search boundaries and missing targets.')

  for (const id of ['bfs', 'dfs']) {
    const { visited } = select(id).at(-1).payload
    assert.deepEqual([...visited].sort(), graphPresets.Mesh.nodes.map(n => n.id), id)
  }
  for (const id of ['prim', 'kruskal']) {
    const { mstEdges } = select(id).at(-1).payload
    assert.equal(mstEdges.length, 5)
    assert.equal(mstEdges.reduce((sum, edge) => sum + edge.weight, 0), 16, id)
  }
  assert.equal(select('dijkstra').at(-1).payload.distances.F, 14)
  assert.deepEqual(select('a-star').at(-1).payload.path, ['A', 'B', 'D', 'E', 'F'])
  const order = select('topological-sort').at(-1).payload.visited
  assert.equal(order.length, graphPresets.Mesh.nodes.length)
  for (const { source, target } of graphPresets.Mesh.edges) {
    assert.ok(order.indexOf(source) < order.indexOf(target), 'Topological order violates ' + source + ' → ' + target)
  }
  state().setGraphData(graphPresets.Ring)
  assert.match(state().steps.at(-1).description, /cycle/i, 'A cycle prevents a complete topological order')
  assert.equal(select('n-queens').at(-1).payload.solutionsCount, 2)
  assert.equal(select('lcs').at(-1).payload.result, 3)
  assert.equal(select('edit-distance').at(-1).payload.result, 2)
  assert.equal(select('knapsack-dp').at(-1).payload.result, 50)
  console.log('Checked traversal, spanning trees, shortest paths and dynamic programming results.')

  clearInputs()
  select('tower-of-hanoi')
  assert.equal(state().applyInputs({ recursionN: 0 }), false)
  select('postfix-eval')
  assert.equal(state().applyInputs({ dpString1: '3 0 /' }), false)
  select('bst')
  assert.equal(state().applyInputs({ treeValues: [9, 9, 8] }), false)
  const original = select('binary-search')
  assert.equal(state().setInputArray([]), false)
  assert.equal(state().steps, original)
  state().prevStep()
  assert.equal(state().currentStepIndex, 0)
  state().setStepIndex(original.length + 100)
  assert.equal(state().currentStepIndex, original.length - 1)
  state().setIsPlaying(true)
  assert.equal(state().currentStepIndex, 0, 'Play at the end restarts')
  state().setSpeed(50)
  state().nextStep()
  assert.equal(state().isPlaying, false, 'Manual navigation must pause playback')
  assert.equal(state().currentStepIndex, 1)
  state().setIsPlaying(true)
  assert.ok(state().setInputArray([2, 3, 4]))
  assert.equal(state().isPlaying, false)
  assert.equal(state().currentStepIndex, 0)
  state().setIsPlaying(true)
  select('bfs')
  await new Promise(resolve => setTimeout(resolve, 100))
  assert.equal(state().currentStepIndex, 0, 'Previous timer changed a new lesson')
  select('binary-search')
  assert.deepEqual(state().inputArray, [2, 3, 4])
  clearInputs()
  select('binary-search')
  assert.deepEqual(state().inputArray, defaultInputs('binary-search').inputArray)
  state().setStepIndex(state().steps.length - 2)
  state().setSpeed(10)
  state().setIsPlaying(true)
  await new Promise(resolve => setTimeout(resolve, 50))
  assert.equal(state().currentStepIndex, state().steps.length - 1)
  assert.equal(state().isPlaying, false, 'Playback stops at the last step')
  console.log('Checked invalid inputs, playback transitions, saved inputs and reset.')
} finally {
  await server.close()
}
