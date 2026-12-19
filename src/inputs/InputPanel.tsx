import { useState } from 'react'
import { ArrowRight, RotateCcw, Shuffle } from 'lucide-react'
import { useAlgorithmStore } from '../store/algorithmStore'
import { arrayLimits, defaultInputs, graphPresets, inputError, inputKind, numericFields, usesStart } from './config'
import type { Inputs } from './config'
import './inputs.css'

type Props = { onApply: () => void }

export function InputPanel({ onApply }: Props) {
  const id = useAlgorithmStore(state => state.selectedAlgo?.id)
  return id && inputKind(id) ? <Editor key={id} id={id} onApply={onApply} /> : null
}

function Editor({ id, onApply }: Props & { id: string }) {
  const kind = inputKind(id)
  const isTree = kind === 'tree'
  const isArray = isTree || kind === 'sort' || kind === 'search' || kind === 'list'
  const [min, max] = arrayLimits(id)
  const [low, high, , label] = numericFields[id] ?? []
  const listText = (data: Inputs) => (isTree ? data.treeValues : data.inputArray).join(', ')
  const current = useAlgorithmStore.getState()
  const [list, setList] = useState(() => listText(current))
  const [number, setNumber] = useState(String(current.recursionN))
  const [first, setFirst] = useState(current.dpString1)
  const [second, setSecond] = useState(current.dpString2)
  const [order, setOrder] = useState(current.sortOrder)
  const [graph, setGraph] = useState(current.graphData)
  const [start, setStart] = useState(current.graphStartNode)
  const [goal, setGoal] = useState(current.graphGoal)
  const [error, setError] = useState('')

  function reset() {
    const defaults = defaultInputs(id)
    setList(listText(defaults))
    setNumber(String(defaults.recursionN))
    setFirst(defaults.dpString1)
    setSecond(defaults.dpString2)
    setOrder(defaults.sortOrder)
    setGraph(defaults.graphData)
    setStart(defaults.graphStartNode)
    setGoal(defaults.graphGoal)
    setError('')
  }

  function shuffle() {
    const numbers = new Set<number>()
    while (numbers.size < Math.min(7, max)) numbers.add(Math.floor(Math.random() * 99) + 1)
    const values = [...numbers]
    setList(values.join(', '))
    if (kind === 'search') setNumber(String(values[Math.floor(Math.random() * values.length)]))
    setError('')
  }

  function apply() {
    const values = defaultInputs(id)
    if (isArray) {
      const parsed = list.split(',').map(item => /^\s*\d+\s*$/.test(item) ? Number(item) : NaN)
      if (isTree) values.treeValues = parsed
      else values.inputArray = parsed
    }
    if (kind === 'number' || kind === 'search') values.recursionN = number.trim() ? Number(number) : NaN
    if (kind === 'sort') values.sortOrder = order
    if (kind === 'strings' || kind === 'expression') {
      values.dpString1 = first.trim()
      values.dpString2 = second.trim()
    }
    if (kind === 'graph') {
      values.graphData = graph
      values.graphStartNode = start
      values.graphGoal = goal
    }

    const message = inputError(id, values)
    if (message) return setError(message)
    if (!current.applyInputs(values)) return setError('Check the input and try again.')
    onApply()
  }

  const presets = Object.entries(graphPresets)
  const nodes = graph.nodes.map(n => <option key={n.id}>{n.id}</option>)
  return (
    <form className="input-editor" noValidate onChange={() => setError('')}
      onSubmit={event => { event.preventDefault(); apply() }}>
      {isArray && (
        <div>
          <div className="input-editor__row">
            <label htmlFor="input-values">{isTree ? 'Insertion order' : 'Input values'}</label>
            <button type="button" onClick={shuffle}><Shuffle size={14} />Randomize</button>
          </div>
          <input data-initial-focus id="input-values" value={list} onChange={event => setList(event.target.value)}
            maxLength={100} spellCheck={false} aria-describedby="input-hint" />
          <small id="input-hint">
            Enter {min === max ? min : `${min}–${max}`} {isTree && 'distinct '}integers from 1 to {isTree ? 99 : 100}, separated by commas.
            {kind === 'search' && id !== 'linear-search' && ' The search uses a sorted copy.'}
          </small>
        </div>
      )}
      {kind === 'sort' && (
        <fieldset>
          <legend>Sort order</legend>
          <div className="input-editor__options">
            {(['asc', 'desc'] as const).map(key =>
              <button key={key} type="button" aria-pressed={order === key}
                onClick={() => {setOrder(key); setError('')}}>{key === 'asc' ? 'Ascending' : 'Descending'}</button>,
            )}
          </div>
        </fieldset>
      )}
      {(kind === 'search' || kind === 'number') && (
        <label>
          {kind === 'search' ? 'Search target' : label}
          <input data-initial-focus={kind === 'number' || undefined} type="number" min={low} max={high} value={number}
            onChange={event => setNumber(event.target.value)} />
          {kind === 'number' && <small>Enter a whole number from {low} to {high}.</small>}
        </label>
      )}
      {kind === 'strings' && (
        <div>
          <div className="input-editor__row">
            <label>First string<input data-initial-focus value={first} onChange={event => setFirst(event.target.value)} /></label>
            <label>Second string<input value={second} onChange={event => setSecond(event.target.value)} /></label>
          </div>
          <small>Use 1–7 characters in each string without spaces or emoji. Letter case matters.</small>
        </div>
      )}
      {kind === 'expression' && (
        <label>
          {id === 'postfix-eval' ? 'Postfix' : 'Prefix'} expression
          <input data-initial-focus value={first} maxLength={64} onChange={event => setFirst(event.target.value)} spellCheck={false} />
          <small>Separate numbers and operators (+, -, *, /) with spaces. Division rounds down.</small>
        </label>
      )}
      {kind === 'graph' && (
        <>
          <fieldset>
            <legend>Graph shape</legend>
            <div className="input-editor__options">
              {presets.map(([name, data]) =>
                <button type="button" key={name} aria-pressed={graph === data} onClick={() => {
                  setGraph(data)
                  setStart(data.nodes[0].id)
                  setGoal(data.nodes.at(-1)!.id)
                }}>{name}</button>,
              )}
            </div>
            <small>{graph.nodes.length} vertices and {graph.edges.length} {id === 'topological-sort' ? 'directed' : 'undirected'} edges.</small>
          </fieldset>
          {usesStart(id) && <div className="input-editor__row">
            <label>Start node<select value={start} onChange={event => setStart(event.target.value)}>{nodes}</select></label>
            {id === 'a-star' &&
              <label>Goal node<select value={goal} onChange={event => setGoal(event.target.value)}>{nodes}</select></label>}
          </div>}
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="input-editor__row">
        <button type="button" onClick={reset}><RotateCcw size={15} />Defaults</button>
        <button type="submit">Apply input <ArrowRight size={16} /></button>
      </div>
    </form>
  )
}
