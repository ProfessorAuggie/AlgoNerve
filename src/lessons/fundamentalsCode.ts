// Pseudocode uses zero-based arrays and inclusive ranges unless marked otherwise.
export const fundamentalsCode: Record<string, string> = {
  'tim-sort': `runs = empty stack
while unprocessed keys remain:
  run = next ascending or strictly decreasing run
  if decreasing(run): reverse(run)
  extend short runs by stable insertion sort
  runs.push(run)
  merge adjacent runs to restore size rules
while runs.size > 1:
  stably merge the top two runs`,

  introsort: `sort(part, budget):
  if size(part) <= cutoff:
    return insertionSort(part)
  if budget == 0:
    return heapSort(part)
  left, right = partitionAroundPivot(part)
  sort(left, budget - 1)
  sort(right, budget - 1)
sort(A, 2 * floor(log2(max(1, n))))`,

  'cycle-sort': `for start from 0 to n - 2:
  held = A[start]
  repeat:
    smaller = count keys < held in A[start+1 .. n-1]
    pos = start + smaller
    if pos == start and held == A[start]: break
    while A[pos] == held: pos += 1
    swap held, A[pos]
  until pos == start`,

  'comb-sort': `gap = n
swapped = true
while gap > 1 or swapped:
  gap = max(1, floor(gap / 1.3))
  swapped = false
  for i from 0 to n - gap - 1:
    if A[i] > A[i + gap]:
      swap A[i], A[i + gap]
      swapped = true`,

  'binary-search-recursive': `search(lo, hi, target):
  if lo > hi: return -1
  mid = lo + floor((hi - lo) / 2)
  if A[mid] == target: return mid
  if A[mid] < target:
    return search(mid + 1, hi, target)
  return search(lo, mid - 1, target)`,

  'tree-traversals-recursive': `visit(node, order):
  if node == null: return
  if order == PRE: emit(node)
  visit(node.left, order)
  if order == IN: emit(node)
  visit(node.right, order)
  if order == POST: emit(node)`,

  'word-search': `match(cell, i):
  if used[cell] or grid[cell] != word[i]: return false
  if i == length(word) - 1: return true
  used[cell] = true
  found = any match(next, i + 1)
          for next in orthogonalNeighbors(cell)
  used[cell] = false
  return found
return any match(cell, 0) for cell in grid`,

  'knights-tour': `tour(square, move):
  board[square] = move
  if move == rows * cols: return true
  for next in legalKnightMoves(square):
    if board[next] == 0 and tour(next, move + 1):
      return true
  board[square] = 0
  return false
tour(start, 1)`,

  'hamiltonian-path': `extend(path):
  if size(path) == vertexCount: return path
  for v in neighbors(path.last):
    if v in path: continue
    result = extend(path + [v])
    if result exists: return result
  return none
for start in vertices:
  result = extend([start])
  if result exists: return result`,

  'combination-sum': `sort distinct positive candidates A
choose(start, remaining, path):
  if remaining == 0:
    emit(path)
    return
  for i from start to n - 1:
    if A[i] > remaining: break
    choose(i, remaining - A[i], path + [A[i]])
choose(0, target, [])`,

  'subset-generation': `subsets(i, chosen):
  if i == n:
    emit(chosen)
    return
  subsets(i + 1, chosen)
  subsets(i + 1, chosen + [A[i]])
subsets(0, [])`,

  'permutations-backtracking': `arrange(prefix, unused):
  if unused is empty:
    emit(prefix)
    return
  for item in unused:
    arrange(prefix + [item], unused minus {item})
arrange([], allItems)`,

  'generate-parentheses': `build(text, opened, closed):
  if closed == n:
    emit(text)
    return
  if opened < n:
    build(text + "(", opened + 1, closed)
  if closed < opened:
    build(text + ")", opened, closed + 1)
build("", 0, 0)`,

  'balanced-parentheses': `stack = []
for symbol in expression:
  if symbol is an opener:
    stack.push(symbol)
  else if symbol is a closer:
    if stack.empty: return false
    if stack.pop() != matchingOpener(symbol):
      return false
return stack.empty`,

  'next-greater-element': `answers = [none] repeated n times
stack = []
for i from 0 to n - 1:
  while stack and A[stack.top] < A[i]:
    j = stack.pop()
    answers[j] = A[i]
  stack.push(i)
return answers`,

  'previous-greater-element': `stack = []
for value in A:
  while stack and stack.top <= value:
    stack.pop()
  emit(stack.top if stack else none)
  stack.push(value)`,

  'stock-span': `days = []
for i from 0 to n - 1:
  while days and price[days.top] <= price[i]:
    days.pop()
  previousHigher = days.top if days else -1
  span[i] = i - previousHigher
  days.push(i)
return span`,

  'largest-rectangle-histogram': `indices = []
best = 0
for i from 0 to n:
  current = height[i] if i < n else 0
  while indices and height[indices.top] >= current:
    h = height[indices.pop()]
    left = indices.top if indices else -1
    width = i - left - 1
    best = max(best, h * width)
  if i < n: indices.push(i)
return best`,

  'min-stack': `stack = []
push(value):
  previous = stack.top.minimum if stack else +∞
  stack.push({value, minimum: min(previous, value)})
pop():
  return stack.pop().value
minimum():
  return stack.top.minimum`,

  'infix-to-postfix': `for token in tokens:
  if operand(token): emit(token)
  else if token == "(": stack.push(token)
  else if token == ")":
    emit popped operators until "(" and discard "("
  else:
    while top has higher priority or a left-associative tie:
      emit(stack.pop())
    stack.push(token)
while stack: emit(stack.pop())`,

  'prefix-conversion': `tokens = reverse(infixTokens)
swap opening and closing parentheses
for each operator in the precedence table:
  reverse its associativity for this pass
temporary = infixToPostfix(tokens, modifiedTable)
return reverse(temporary)`,

  'monotonic-stack': `stack = []
for i from 0 to n - 1:
  while stack and A[stack.top] >= A[i]:
    stack.pop()
  previousSmaller[i] = stack.top if stack else none
  stack.push(i)
return previousSmaller`,

  'sliding-window-maximum': `deque = []
for i from 0 to n - 1:
  while deque and deque.front <= i - k:
    deque.popFront()
  while deque and A[deque.back] <= A[i]:
    deque.popBack()
  deque.pushBack(i)
  if i >= k - 1: emit(A[deque.front])`,

  'first-negative-integer': `queue = []
for i from 0 to n - 1:
  while queue and queue.front <= i - k:
    queue.popFront()
  if A[i] < 0: queue.pushBack(i)
  if i >= k - 1:
    emit(A[queue.front] if queue else 0)`,

  'deque-operations': `pushFront(node):
  node.prev, node.next = null, front
  if front: front.prev = node
  else: back = node
  front = node
popFront():
  if front == null: return none
  old, front = front, front.next
  if front: front.prev = null
  else: back = null
  old.next = null
  return old
pushBack(node):
  node.prev, node.next = back, null
  if back: back.next = node
  else: front = node
  back = node
popBack():
  if back == null: return none
  old, back = back, back.prev
  if back: back.next = null
  else: front = null
  old.prev = null
  return old`,

  'reverse-linked-list': `previous = null
current = head
while current:
  saved = current.next
  current.next = previous
  previous = current
  current = saved
return previous`,

  'reverse-k-groups': `reverseGroups(head, k):
  after = head
  repeat k times:
    if after == null: return head
    after = after.next
  previous, current = null, head
  while current != after:
    saved = current.next
    current.next = previous
    previous, current = current, saved
  head.next = reverseGroups(after, k)
  return previous`,

  'detect-cycle-linked-list': `slow = fast = head
while fast and fast.next:
  slow = slow.next
  fast = fast.next.next
  if slow == fast: return true
return false`,

  'find-middle-linked-list': `slow = fast = head
while fast and fast.next:
  slow = slow.next
  fast = fast.next.next
return slow`,

  'merge-linked-lists': `dummy = new Node()
tail = dummy
while left and right:
  if left.value <= right.value:
    tail.next, left = left, left.next
  else:
    tail.next, right = right, right.next
  tail = tail.next
tail.next = left if left else right
return dummy.next`,

  'palindrome-linked-list': `if head == null: return true
slow = fast = head
while fast.next and fast.next.next:
  slow = slow.next
  fast = fast.next.next
suffix = reverse(slow.next)
a, b = head, suffix
while b and a.value == b.value:
  a, b = a.next, b.next
slow.next = reverse(suffix)
return b == null`,

  'remove-nth-node': `dummy = Node(next = head)
slow = fast = dummy
if n < 1: return head
repeat n times:
  fast = fast.next
  if fast == null: return head
while fast.next:
  slow, fast = slow.next, fast.next
slow.next = slow.next.next
return dummy.next`,

  'intersection-point-linked-list': `p, q = first, second
while p != q:
  p = p.next if p else second
  q = q.next if q else first
return p`,

  'flatten-linked-list': `node = head
while node:
  if node.child:
    tail = node.child
    while tail.next: tail = tail.next
    tail.next = node.next
    node.next = node.child
    node.child = null
  node = node.next
return head`,

  'lru-cache': `get(key):
  if key not in map: return miss
  moveToFront(map[key])
  return map[key].value
put(key, value):
  if capacity == 0: return
  if key in map: unlink(map[key])
  else if map.size == capacity:
    evicted = removeTail()
    delete map[evicted.key]
  map[key] = insertFront(key, value)`,

  'tree-inorder': `inorder(node):
  if node == null: return
  inorder(node.left)
  emit(node.key)
  inorder(node.right)`,

  'tree-preorder': `preorder(node):
  if node == null: return
  emit(node.key)
  preorder(node.left)
  preorder(node.right)`,

  'tree-postorder': `postorder(node):
  if node == null: return
  postorder(node.left)
  postorder(node.right)
  emit(node.key)`,

  'tree-levelorder': `queue = [root] if root else []
while queue:
  node = queue.popFront()
  emit(node.key)
  if node.left: queue.pushBack(node.left)
  if node.right: queue.pushBack(node.right)`,

  'tree-zigzag': `queue = [root] if root else []
forward = true
while queue:
  width = queue.size
  level = new array(width)
  for i from 0 to width - 1:
    node = queue.popFront()
    slot = i if forward else width - 1 - i
    level[slot] = node.key
    enqueue existing children left to right
  emit(level)
  forward = not forward`,

  'tree-height': `height(node):
  if node == null: return 0
  left = height(node.left)
  right = height(node.right)
  return 1 + max(left, right)`,

  'tree-max-path-sum': `best = -∞
gain(node):
  if node == null: return 0
  left = max(0, gain(node.left))
  right = max(0, gain(node.right))
  best = max(best, node.key + left + right)
  return node.key + max(left, right)
gain(root)
return best`,

  'tree-boundary': `if root == null: return
emit(root.key)
if leaf(root): return
walk from root.left, preferring left else right:
  emit each nonleaf key
visit leaves of root from left to right:
  emit each leaf key
walk from root.right, preferring right else left:
  stack.push each nonleaf key
while stack: emit(stack.pop())`,

  'tree-vertical': `columns = map of lists
queue = [(root, 0)] if root else []
while queue:
  node, c = queue.popFront()
  columns[c].append(node.key)
  if node.left: queue.pushBack((node.left, c - 1))
  if node.right: queue.pushBack((node.right, c + 1))
for c in sorted(columns.keys):
  emit(columns[c])`,

  'bst-delete': `remove(node, key):
  if node == null: return null
  if key < node.key: node.left = remove(node.left, key)
  else if key > node.key:
    node.right = remove(node.right, key)
  else:
    if node.left == null: return node.right
    if node.right == null: return node.left
    node.key = leftmost(node.right).key
    node.right = remove(node.right, node.key)
  return node`,

  'bst-search': `node = root
while node:
  if key == node.key: return node
  if key < node.key: node = node.left
  else: node = node.right
return none`,

  'validate-bst': `valid(node, low, high):
  if node == null: return true
  if node.key <= low or node.key >= high:
    return false
  return valid(node.left, low, node.key)
     and valid(node.right, node.key, high)
return valid(root, -∞, +∞)`,

  'kth-smallest-bst': `node, stack = root, []
while node or stack:
  while node:
    stack.push(node)
    node = node.left
  node = stack.pop()
  k -= 1
  if k == 0: return node.key
  node = node.right
return none`,

  'bst-floor-ceil': `node = root
low, high = none, none
while node:
  if node.key == target: return target, target
  if node.key < target:
    low, node = node.key, node.right
  else:
    high, node = node.key, node.left
return low, high`,

  'bst-range-queries': `report(node, lo, hi):
  if node == null: return
  if lo < node.key: report(node.left, lo, hi)
  if lo <= node.key <= hi: emit(node.key)
  if hi > node.key: report(node.right, lo, hi)`,

  'splay-tree': `# rotateUp(x) lifts x over its parent
while x.parent:
  p = x.parent
  if p.parent == null:
    rotateUp(x)
  else if side(x) == side(p):
    rotateUp(p)
    rotateUp(x)
  else:
    rotateUp(x)
    rotateUp(x)
return x`,

  treap: `node = insertByKey(root, key, randomPriority())
while node.parent:
  parent = node.parent
  if parent.priority >= node.priority: break
  if node == parent.left:
    rotateRight(parent)
  else:
    rotateLeft(parent)
return currentRoot`,

  'b-plus-tree': `leaf = descendToLeaf(root, key)
insertInOrder(leaf, key, record)
if leaf.size <= capacity: return
right = splitOffUpperHalf(leaf)
right.next = leaf.next
leaf.next = right
separator = right.firstKey
insertIntoParent(leaf, separator, right)
split overflowing ancestors up to the root
if the root splits: create a new root
rangeScan(low, high):
  leaf = descendToLeaf(root, low)
  while leaf:
    for key in leaf.keys:
      if key > high: return
      if key >= low: emit(key)
    leaf = leaf.next`,
}
