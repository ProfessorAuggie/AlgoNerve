// Pseudocode for the illustrated examples in graphs.ts.
export const graphsCode: Record<string, string> = {
  'heapify-ops': `siftDown(heap, i):
  while 2*i + 1 < size(heap):
    child = 2*i + 1
    if child + 1 < size(heap) and heap[child + 1] > heap[child]:
      child += 1
    if heap[i] >= heap[child]: break
    swap(heap[i], heap[child])
    i = child`,

  'build-heap': `buildMaxHeap(values):
  lastParent = floor(size(values) / 2) - 1
  for i from lastParent down to 0:
    siftDown(values, i)
  return values`,

  'k-largest-elements': `largest(stream, k):
  heap = minHeap()
  for x in stream:
    if size(heap) < k: heap.push(x)
    else if x > heap.min():
      heap.replaceMin(x)
  return heap.items()`,

  'median-stream': `# lower is a max-heap, upper a min-heap
addAndRead(x):
  lower.push(x)
  upper.push(lower.popMax())
  if size(upper) > size(lower):
    lower.push(upper.popMin())
  if size(lower) > size(upper):
    return lower.max()
  return (lower.max() + upper.min()) / 2`,

  'merge-k-lists': `merge(lists):
  heads = minHeap(key = node.value)
  for list in lists:
    if list.head: heads.push(list.head)
  while heads is not empty:
    node = heads.popMin()
    emit node.value
    if node.next: heads.push(node.next)`,

  'priority-scheduling': `waiting = maxHeap(key = (priority, -arrivalOrder))
for each tick:
  for task in newArrivals(tick):
    waiting.push(task)
  if waiting is not empty:
    run(waiting.popMax())`,

  'trie-insert': `insert(word):
  node = root
  for letter in word:
    if letter not in node.children:
      node.children[letter] = newNode()
    node = node.children[letter]
  node.terminal = true`,

  'trie-search': `contains(word):
  node = root
  for letter in word:
    if letter not in node.children: return false
    node = node.children[letter]
  return node.terminal`,

  'trie-prefix-search': `hasPrefix(prefix):
  node = root
  for letter in prefix:
    if letter not in node.children: return false
    node = node.children[letter]
  return true`,

  'trie-autocomplete': `suggest(prefix):
  node = follow(root, prefix)
  if node exists: collect(node, prefix)

collect(node, word):
  if node.terminal: emit word
  for letter in sorted(node.children.keys()):
    collect(node.children[letter], word + letter)`,

  'trie-word-dictionary': `match(node, pattern, i):
  if i == length(pattern): return node.terminal
  letter = pattern[i]
  if letter == ".":
    for child in node.children.values():
      if match(child, pattern, i + 1): return true
    return false
  if letter not in node.children: return false
  return match(node.children[letter], pattern, i + 1)`,

  'trie-xor-max-pair': `root = binaryTrie(allValues, width)
best = 0
for x in allValues:
  node = root
  for bit in bitsFromHighToLow(x, width):
    if node.has(1 - bit): node = node.child(1 - bit)
    else: node = node.child(bit)
  best = max(best, x XOR node.value)
return best`,

  'hash-frequency-count': `counts = map()
for item in input:
  old = counts.get(item, default = 0)
  counts[item] = old + 1
return counts`,

  'hash-two-sum': `seen = map()
for i, x in enumerate(values):
  needed = target - x
  if needed in seen:
    return [seen[needed], i]
  seen[x] = i
return noPair`,

  'hash-group-anagrams': `groups = map()
for word in words:
  key = join(sorted(word))
  if key not in groups: groups[key] = []
  groups[key].append(word)
return groups.values()`,

  'hash-longest-consecutive': `values = set(input)
best = 0
for x in values:
  if x - 1 in values: continue
  end = x
  while end + 1 in values: end += 1
  best = max(best, end - x + 1)
return best`,

  'hash-rolling-hash': `power = base^(width - 1) mod modulus
hash = 0
for digit in firstWindow:
  hash = (hash * base + digit) mod modulus
emit hash
for outgoing, incoming in windowSlides:
  hash = (hash - outgoing * power) mod modulus
  hash = (hash * base + incoming) mod modulus
  emit hash`,

  'hash-rabin-karp': `m = length(pattern)
if m > length(text): return
target = fingerprint(pattern)
window = fingerprint(text[0:m])
for start from 0 to length(text) - m:
  if window == target and text[start:start+m] == pattern:
    emit start
  if start + m < length(text):
    window = roll(window, text[start], text[start+m])`,

  'graph-iterative-dfs': `stack = [start]
visited = set()
while stack is not empty:
  u = stack.pop()
  if u in visited: continue
  visited.add(u)
  emit u
  for v in reversed(neighbors(u)):
    if v not in visited: stack.push(v)`,

  'bellman-ford': `dist = infinity for each vertex
dist[start] = 0
repeat |V| - 1 times:
  for (u, v, w) in edges:
    dist[v] = min(dist[v], dist[u] + w)
for (u, v, w) in edges:
  if dist[u] + w < dist[v]:
    return reachableNegativeCycle
return dist`,

  'floyd-warshall': `dist = matrix filled with infinity
for v in vertices: dist[v,v] = 0
for (u, v, w) in edges:
  dist[u,v] = min(dist[u,v], w)
for k in vertices:
  for i in vertices:
    for j in vertices:
      via = dist[i,k] + dist[k,j]
      dist[i,j] = min(dist[i,j], via)
return dist`,

  'johnson-algorithm': `extended = addSourceWithZeroEdges(graph, S)
h = bellmanFord(extended, S)
if h reports a negative cycle: stop
for (u, v, w) in graph.edges:
  newWeight[u,v] = w + h[u] - h[v]
for u in graph.vertices:
  d = dijkstra(graph, u, newWeight)
  for v in graph.vertices:
    dist[u,v] = d[v] - h[u] + h[v]
return dist`,

  spfa: `# Assume no reachable negative cycle.
dist = infinity for each vertex
dist[start] = 0
queue = [start]
while queue is not empty:
  u = queue.popFront()
  for (v, w) in outgoing(u):
    if dist[u] + w >= dist[v]: continue
    dist[v] = dist[u] + w
    if v not in queue: queue.pushBack(v)`,

  boruvka: `groups = disjointSets(vertices)
while groups.count > 1:
  cheapest = emptyMap()
  for (u, v, w) in edges:
    a, b = groups.find(u), groups.find(v)
    if a == b: continue
    keepCheapest(cheapest, [a, b], (u, v, w))
  if cheapest is empty: break
  for edge in cheapest.values():
    if groups.union(edge.u, edge.v): emit edge`,

  'topological-kahn': `degree = incomingEdgeCounts(graph)
ready = queue(vertices with degree 0)
order = []
while ready is not empty:
  u = ready.popFront()
  order.append(u)
  for v in outgoing(u):
    degree[v] -= 1
    if degree[v] == 0: ready.pushBack(v)
return order if size(order) == |V| else cycle`,

  'topological-dfs': `finished = []
visit(u):
  if state[u] == active: fail("cycle")
  if state[u] == done: return
  state[u] = active
  for v in outgoing(u): visit(v)
  state[u] = done
  finished.append(u)
for u in vertices: visit(u)
return reverse(finished)`,

  'union-find': `# Initially each vertex is its own parent.
union(u, v):
  a, b = find(u), find(v)
  if a == b: return false
  if rank[a] < rank[b]: swap(a, b)
  parent[b] = a
  if rank[a] == rank[b]: rank[a] += 1
  return true
connected(u, v):
  return find(u) == find(v)`,

  'dsu-ops': `find(x):
  if parent[x] != x:
    parent[x] = find(parent[x])
  return parent[x]
union(x, y):
  a, b = find(x), find(y)
  if a == b: return
  if rank[a] < rank[b]: swap(a, b)
  parent[b] = a
  if rank[a] == rank[b]: rank[a] += 1`,

  'connected-components': `label = unassigned for each vertex
count = 0
for start in vertices:
  if label[start] is assigned: continue
  count += 1
  for v in DFS(graph, start):
    label[v] = count
return count, label`,

  'strongly-connected-components': `finished = dfsFinishOrder(graph)
backward = transpose(graph)
assigned = set()
for start in reversed(finished):
  if start in assigned: continue
  group = DFS(backward, start, skip = assigned)
  assigned.addAll(group)
  emit group`,

  kosaraju: `finished = []
for u in vertices:
  if unseen(u): DFS(graph, u, onExit = finished.append)
reversedGraph = transpose(graph)
clearVisited()
for u in reversed(finished):
  if seen(u): continue
  group = DFS(reversedGraph, u, skipVisited = true)
  emit group`,

  tarjan: `visit(u):
  index[u] = low[u] = nextIndex()
  stack.push(u)
  for v in outgoing(u):
    if v is unvisited:
      visit(v)
      low[u] = min(low[u], low[v])
    else if v in stack: low[u] = min(low[u], index[v])
  if low[u] == index[u]: emit stack.popThrough(u)
for u in vertices: if unvisited(u): visit(u)`,

  'cycle-undirected-dfs': `hasCycle(u, parent):
  seen.add(u)
  for v in neighbors(u):
    if v == parent: continue
    if v in seen: return true
    if hasCycle(v, u): return true
  return false
for u in vertices:
  if u not in seen and hasCycle(u, none): return true
return false`,

  'cycle-directed-dfs': `hasCycle(u):
  if state[u] == active: return true
  if state[u] == done: return false
  state[u] = active
  for v in outgoing(u):
    if hasCycle(v): return true
  state[u] = done
  return false
return any(hasCycle(u) for u in vertices)`,

  'cycle-union-find': `groups = disjointSets(vertices)
for (u, v) in undirectedEdges:
  if groups.find(u) == groups.find(v):
    return cycleFound
  groups.union(u, v)
return noCycle`,

  'cycle-floyd': `slow = fast = head
while fast and fast.next:
  slow = slow.next
  fast = fast.next.next
  if slow == fast:
    slow = head
    while slow != fast:
      slow, fast = slow.next, fast.next
    return slow
return noCycle`,

  'ford-fulkerson': `residual = makeResidualGraph(network)
flow = 0
while path = findPath(residual, S, T):
  amount = min(residual[u,v] for (u,v) in path)
  for (u, v) in path:
    residual[u,v] -= amount
    residual[v,u] += amount
  flow += amount
return flow`,

  'edmonds-karp': `residual = makeResidualGraph(network)
flow = 0
while path = BFS(residual, S, T, capacity > 0):
  amount = minimumCapacity(path)
  for (u, v) in path:
    residual[u,v] -= amount
    residual[v,u] += amount
  flow += amount
return flow`,

  dinics: `residual = makeResidualGraph(network)
flow = 0
while true:
  levels = bfsLevels(residual, S)
  if T not in levels: break
  layered = residual edges advancing one level
  while path = DFS(layered, S, T, capacity > 0):
    amount = minimumCapacity(path)
    augment(residual, path, amount)
    flow += amount
return flow`,

  'push-relabel': `height = 0 for each vertex
height[S] = |V|
saturateOutgoingEdges(S)
while internal vertex u has excess > 0:
  if residual neighbor v has height[v] == height[u] - 1:
    amount = min(excess[u], residual[u,v])
    push(u, v, amount)
  else:
    height[u] = 1 + minHeight(residualNeighbors(u))
return excess[T]`,

  'min-cut-max-flow': `flow, residual = maxFlow(network, S, T)
left = reachable(residual, S, capacity > 0)
right = vertices minus left
cut = []
for edge in network.edges:
  if edge.from in left and edge.to in right:
    cut.append(edge)
assert sum(edge.capacity for edge in cut) == flow
return cut, flow`,

  'segment-tree-ops': `# Each internal sum is left.sum + right.sum.
query(node, lo, hi):
  if node.end < lo or hi < node.start: return 0
  if lo <= node.start and node.end <= hi:
    return node.sum
  return query(node.left, lo, hi) + query(node.right, lo, hi)
update(leaf, value):
  leaf.sum = value
  for p in ancestorsFromBottom(leaf):
    p.sum = p.left.sum + p.right.sum`,

  'segment-tree-lazy': `apply(node, delta):
  node.sum, node.pending += node.length * delta, delta
add(node, range, delta):
  if disjoint(node, range): return
  if range covers node: return apply(node, delta)
  for child in node.children:
    apply(child, node.pending)
    add(child, range, delta)
  node.pending = 0
  node.sum = node.left.sum + node.right.sum
query(node, range):
  if disjoint(node, range): return 0
  if range covers node: return node.sum
  for child in node.children:
    apply(child, node.pending)
  node.pending = 0
  return sum(query(child, range) for child in node.children)`,

  'rurq-fenwick': `change(i, d):
  if i > n: return
  first.add(i, d)
  second.add(i, d * (i - 1))
addRange(l, r, d):
  change(l, d)
  change(r + 1, -d)
prefix(i):
  return i * first.sum(i) - second.sum(i)
rangeSum(l, r) = prefix(r) - prefix(l - 1)`,

  'eulerian-path': `# Start at an odd endpoint if there is one.
stack = [start]
walk = []
while stack is not empty:
  u = stack.top()
  if u has unused edge (u, v):
    markEdgeUsed(u, v)
    stack.push(v)
  else: walk.append(stack.pop())
return reverse(walk)`,

  'tsp-dp': `dp = table filled with infinity
for v in cities except A:
  dp[{v},v] = cost[A,v]
for S in nonempty subsets excluding A, smallest first:
  for v in S:
    for u in S except v:
      before = dp[S minus {v},u]
      dp[S,v] = min(dp[S,v], before + cost[u,v])
all = cities minus {A}
return min(dp[all,v] + cost[v,A] for v in all)`,

  'two-sat': `for (p OR q) in clauses:
  graph.addEdge(NOT p, q)
  graph.addEdge(NOT q, p)
group = stronglyConnectedComponents(graph)
order = topologicalPositions(condense(graph, group))
for x in variables:
  if group[x] == group[NOT x]: return impossible
  value[x] = order[group[x]] > order[group[NOT x]]
return value`,

  'bridges-articulation': `visit(u, parent):
  time[u] = low[u] = nextTime()
  for v in neighbors(u) except parent:
    if seen(v): low[u] = min(low[u], time[v])
    else:
      visit(v, u)
      low[u] = min(low[u], low[v])
      if low[v] > time[u]: markBridge(u, v)
      if parent exists and low[v] >= time[u]: markCutVertex(u)
  if root(u) and DFSchildren(u) > 1: markCutVertex(u)`,
}
