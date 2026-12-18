export const mathCode: Record<string, string> = {
  'climbing-stairs': `ways[0] = 1
if n >= 1: ways[1] = 1
for stair = 2 to n:
  ways[stair] = ways[stair-1] + ways[stair-2]
return ways[n]`,

  'house-robber': `older, best = 0, 0
for amount in houses:
  take = older + amount
  skip = best
  older, best = best, max(take, skip)
return best`,

  'decode-ways': `ways = zeros(length(s) + 1)
ways[0] = 1
for i = 1 to length(s):
  if s[i-1] != '0':
    ways[i] += ways[i-1]
  if i >= 2 and 10 <= int(s[i-2:i]) <= 26:
    ways[i] += ways[i-2]
return ways[length(s)]`,

  'fractional-knapsack': `sort items by value / weight, descending
total = 0
for item in items:
  take = min(room, item.weight)
  total += take * item.value / item.weight
  room -= take
  if room == 0: break
return total`,

  'activity-selection': `sort activities by finish time
free = -∞
for activity in activities:
  if activity.start >= free:
    choose(activity)
    free = activity.finish`,

  'huffman-coding-greedy': `heap = minHeap(leaves, by = frequency)
while size(heap) > 1:
  a = heap.popMin()
  b = heap.popMin()
  heap.push(node(a.freq + b.freq, a, b))
root = heap.popMin()
walk root, appending 0 on left and 1 on right
emit each leaf's path as its code`,

  'job-sequencing': `sort jobs by decreasing profit
slot[1..jobCount] = empty
for job in jobs:
  for t = min(job.deadline, jobCount) down to 1:
    if slot[t] is empty:
      slot[t] = job
      break
return slot`,

  'optimal-merge-patterns': `files = minHeap(lengths)
cost = 0
while size(files) > 1:
  merged = files.popMin() + files.popMin()
  cost += merged
  files.push(merged)
return cost`,

  'strassen-matrix': `multiply(A, B):
  if size(A) == 1: return A * B
  [a,b;c,d], [e,f;g,h] = quadrants(A), quadrants(B)
  # Each × recursively multiplies two blocks.
  p1 = (a+d) × (e+h)
  p2, p3 = (c+d) × e, a × (f-h)
  p4, p5 = d × (g-e), (a+b) × h
  p6, p7 = (c-a) × (e+f), (b-d) × (g+h)
  return [[p1+p4-p5+p7, p3+p5],
          [p2+p4, p1-p2+p3+p6]]`,

  'median-of-medians': `select(values, k):  # ranks start at 1
  if size(values) <= 10: return sorted(values)[k-1]
  groups = chunks(values, 5)
  m = [medianOfSorted(g) for g in groups]
  pivot = select(m, ceil(size(m) / 2))
  low, equal, high = partition(values, pivot)
  if k <= size(low): return select(low, k)
  offset = size(low) + size(equal)
  if k <= offset: return pivot
  return select(high, k - offset)`,

  'closest-pair': `closest(X, Y):  # same points sorted by x and y
  if size(X) <= 3: return bruteForceDistance(X)
  L, R = splitInHalf(X)
  LY, RY = stableSplitByMembership(Y, L)
  d = min(closest(L, LY), closest(R, RY))
  mid = (last(L).x + first(R).x) / 2
  strip = [p for p in Y if abs(p.x - mid) < d]
  for p in strip:
    for q in nextSeven(p, strip): d = min(d, distance(p,q))
  return d`,

  kmp: `# Build the border table by matching P against itself.
advance(j, c):
  while j > 0 and P[j] != c: j = border[j-1]
  return j + (1 if P[j] == c else 0)
border[0] = 0
for i = 1 to m-1: border[i] = advance(border[i-1], P[i])
j = 0
for i = 0 to n-1:
  j = advance(j, text[i])
  if j == m: return i - m + 1`,

  'z-algorithm': `s = pattern + separator + text
Z = zeros(length(s))
left, right = 0, 0  # right is exclusive
for i = 1 to length(s)-1:
  if i < right: Z[i] = min(right-i, Z[i-left])
  while i+Z[i] < length(s) and s[Z[i]] == s[i+Z[i]]:
    Z[i] += 1
  if i+Z[i] > right: left, right = i, i+Z[i]
  if Z[i] == length(pattern):
    report(i - length(pattern) - 1)`,

  manachers: `s = insertSeparators(text)
radius = zeros(length(s))
center, right = 0, 0
for i = 0 to length(s)-1:
  mirror = 2 * center - i
  r = min(radius[mirror], right-i) if i < right else 0
  while inBounds(i-r-1, i+r+1) and s[i-r-1] == s[i+r+1]:
    r += 1
  radius[i] = r
  if i+r > right: center, right = i, i+r
return max(radius)`,

  'boyer-moore': `last = lastIndices(P, missing = -1)
good = goodSuffixShifts(P)
start = 0
while start + m <= n:
  j = m - 1
  while j >= 0 and P[j] == text[start+j]:
    j -= 1
  if j < 0: return start
  bad = j - last[text[start+j]]
  start += max(1, bad, good[j])`,

  'aho-corasick': `root = buildTrie(keywords)
for node in breadthFirstOrder(excludingRoot):
  fail[node] = longestProperSuffixInTrie(node)
  output[node] += output[fail[node]]
state = root
for c in text:
  while state != root and noEdge(state, c):
    state = fail[state]
  state = childOrDefault(state, c, root)
  emit(output[state])`,

  'lcp-array': `rank = inversePermutation(suffixArray)
h = 0
for i = 0 to n-1:
  r = rank[i]
  if r > 0:
    j = suffixArray[r-1]
    while max(i,j)+h < n and s[i+h] == s[j+h]:
      h += 1
  else: h = 0
  LCP[r] = h
  h = max(0, h-1)`,

  'single-number': `result = 0
for value in numbers:
  result = result XOR value
return result`,

  'hamming-weight': `count = 0
while word != 0:
  word = word AND (word - 1)
  count += 1
return count`,

  'counting-bits': `count[0] = 0
for i = 1 to n:
  higher = i >> 1
  count[i] = count[higher] + (i AND 1)
return count`,

  'reverse-bits': `# All shifts use unsigned 32-bit words.
masks = [0x55555555, 0x33333333, 0x0F0F0F0F,
         0x00FF00FF, 0x0000FFFF]
for width, mask in zip([1,2,4,8,16], masks):
  low = (x AND mask) << width
  high = (x >> width) AND mask
  x = low OR high
return x`,

  'power-of-two': `if n <= 0: return false
smaller = n - 1
remaining = n AND smaller
return remaining == 0`,

  'bitwise-and-range': `shifts = 0
while low != high:
  low = low >> 1
  high = high >> 1
  shifts += 1
return low << shifts`,

  'euclidean-gcd': `gcd(a, b):
  if b == 0: return abs(a)
  remainder = a mod b
  return gcd(b, remainder)`,

  'extended-gcd': `extendedGCD(a, b):
  if b == 0: return (a, 1, 0)
  quotient, remainder = divmod(a, b)
  g, x, y = extendedGCD(b, remainder)
  return (g, y, x - quotient * y)`,

  'sieve-eratosthenes': `prime[2..n] = true
for p = 2 to floor(sqrt(n)):
  if prime[p]:
    for multiple = p*p to n step p:
      prime[multiple] = false
return [i for i in 2..n if prime[i]]`,

  'prime-factorization': `divisor = 2
while divisor * divisor <= n:
  while n mod divisor == 0:
    emit(divisor)
    n = n / divisor
  divisor = 3 if divisor == 2 else divisor + 2
if n > 1: emit(n)`,

  'modular-exponentiation': `product = 1 mod modulus
base = base mod modulus
while exponent > 0:
  if exponent mod 2 == 1:
    product = (product * base) mod modulus
  base = (base * base) mod modulus
  exponent = exponent >> 1
return product`,

  'euler-totient': `result = n
p = 2
while p * p <= n:
  if n mod p == 0:
    result -= result / p
    while n mod p == 0: n = n / p
  p += 1
if n > 1: result -= result / n
return result`,

  'matrix-rotation': `for i = 0 to n-1:
  for j = i+1 to n-1:
    swap(M[i][j], M[j][i])
for row in M:
  reverseInPlace(row)
return M`,

  'spiral-traversal': `top, bottom, left, right = 0, rows-1, 0, cols-1
while top <= bottom and left <= right:
  emit M[top][left..right]
  top += 1
  emit M[top..bottom][right]
  right -= 1
  if top <= bottom: emit M[bottom][right down to left]
  bottom -= 1
  if left <= right: emit M[bottom down to top][left]
  left += 1`,

  'matrix-transpose': `T = matrix(cols, rows)
for j = 0 to cols-1:
  for i = 0 to rows-1:
    T[j][i] = M[i][j]
return T`,

  'set-matrix-zeroes': `clearTop = anyZero(firstRow)
clearLeft = anyZero(firstColumn)
for i,j in interior:
  if M[i][j] == 0:
    M[i][0], M[0][j] = 0, 0
for i,j in interior:
  if M[i][0] == 0 or M[0][j] == 0:
    M[i][j] = 0
if clearTop: zero(firstRow)
if clearLeft: zero(firstColumn)`,

  'flood-fill': `old = grid[seed]
if old == color: return
queue = [seed]
grid[seed] = color
while queue is not empty:
  p = queue.popFront()
  for q in neighbors4(p):
    if inBounds(q) and grid[q] == old:
      grid[q] = color
      queue.pushBack(q)`,

  'graham-scan': `anchor = min(points, by = (y, x))
sort other points by polar angle, then distance
stack = [anchor]
for p in other points:
  while size(stack) >= 2 and turn(stack[-2], stack[-1], p) <= 0:
    stack.pop()
  stack.push(p)
return stack`,

  'jarvis-march': `start = leftmost(points)
p = start
repeat:
  hull.append(p)
  q = any point other than p
  for r in points:
    side = turn(p, q, r)
    if side < 0 or (side == 0 and dist(p,r) > dist(p,q)):
      q = r
  p = q
until p == start`,

  'line-intersection': `turn(a,b,c) = cross(b-a, c-a)
x, y = turn(A,B,C), turn(A,B,D)
u, v = turn(C,D,A), turn(C,D,B)
if x*y < 0 and u*v < 0: return true
if x == 0 and inBox(C,A,B): return true
if y == 0 and inBox(D,A,B): return true
if u == 0 and inBox(A,C,D): return true
if v == 0 and inBox(B,C,D): return true
return false`,

  'point-in-polygon': `inside = false
for a,b in edgesIncludingClosingEdge(polygon):
  if pointOnSegment(q,a,b): return boundary
  if (a.y > q.y) != (b.y > q.y):
    t = (q.y - a.y) / (b.y - a.y)
    x = a.x + t * (b.x - a.x)
    if x > q.x: inside = not inside
return inside`,

  'shoelace-formula': `forward, backward = 0, 0
for i = 0 to n-1:
  j = (i+1) mod n
  forward += x[i] * y[j]
  backward += y[i] * x[j]
return abs(forward - backward) / 2`,

  'fisher-yates': `for end = length(A)-1 down to 1:
  j = uniformInteger(0, end)  # inclusive
  swap(A[end], A[j])
return A`,

  'reservoir-sampling': `sample = []
for i, item in enumerate(stream, start = 1):
  if i <= k:
    sample.append(item)
  else:
    j = uniformInteger(1, i)
    if j <= k: sample[j-1] = item
return sample`,

  'monte-carlo': `hits = 0
repeat trials times:
  x = uniform(0, 1)
  y = uniform(0, 1)
  if x*x + y*y <= 1:
    hits += 1
return 4 * hits / trials`,

  'las-vegas-pivot': `select(values, k):  # ranks start at 1
  pivot = randomChoice(values)
  low, equal, high = partition(values, pivot)
  if k <= size(low): return select(low, k)
  offset = size(low) + size(equal)
  if k <= offset: return pivot
  return select(high, k - offset)`,

  mapreduce: `parallel for chunk in chunks:
  for word in chunk:
    emit(word, 1)
groups = shuffleByKey(emittedPairs)
parallel for key, values in groups:
  output(key, sum(values))`,

  'parallel-merge-sort': `parallelSort(A):
  if length(A) <= 2: return sorted(A)
  left, right = splitInHalf(A)
  L = spawn parallelSort(left)
  R = spawn parallelSort(right)
  wait for L and R
  return mergeSorted(L, R)`,

  'producer-consumer': `free, filled = semaphore(capacity), semaphore(0)
produce(item):
  wait(free)
  with queueLock: queue.append(item)
  signal(filled)
consume():
  wait(filled)
  with queueLock: item = queue.popFront()
  signal(free)
  return item`,

  'dining-philosophers': `dine(person):
  pair = adjacentForks(person)
  with waiterLock:
    line.append(person)
    await line.front == person and bothFree(pair)
    line.popFront()
    reserve(pair)
  eat()
  with waiterLock: release(pair)
# await releases the lock until its condition holds.`,

  'gradient-descent': `w, b = 0, 0
repeat epochs times:
  errors = [w*x + b - y for x,y in samples]
  dw = mean(errors[i] * samples[i].x for i in indices)
  db = mean(errors)
  w = w - rate * dw
  b = b - rate * db
return w, b`,

  'k-means': `centers = chooseKPoints(data)
labels = unassigned
repeat:
  next = [nearestCenter(p, centers) for p in data]
  if next == labels: break
  labels = next
  for j = 0 to k-1:
    group = pointsWithLabel(j)
    if group is not empty: centers[j] = mean(group)
return centers, labels`,

  knn: `neighbors = []
for point, label in training:
  d = distance(point, query)
  neighbors.append((d, label))
closest = takeSmallest(neighbors, k, by = distance)
votes = countLabels(closest)
return mostFrequentLabel(votes)`,

  'decision-tree-induction': `grow(rows, features):
  if pure(rows) or noFeatures(features):
    return leaf(majorityLabel(rows))
  for f in features:
    children = groupBy(rows, f)
    after = sum(size(c) * entropy(c) for c in children)
    gain[f] = entropy(rows) - after / size(rows)
  best = featureWithMaxGain(gain)
  return node(best, [grow(c, features - {best})
                     for c in groupBy(rows, best)])`,

  perceptron: `for epoch in 1..epochs:
  for x, label in examples:
    score = dot(w, x) + b
    prediction = 1 if score >= 0 else -1
    if prediction != label:
      w = w + rate * label * x
      b = b + rate * label
return w, b`,
}
