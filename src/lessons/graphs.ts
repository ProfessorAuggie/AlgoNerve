import type { Guides } from './types'

export const graphs: Guides = {
  // Heaps
  'heapify-ops': {
    lines: [6, 7, 8, 2],
    steps: [
      ['Find the violation', 'In a max-heap each parent must be at least as large as both children. Here the root 2 sits above 9 and 7.', { Heap: [2, 9, 7, 6, 3] }, { Heap: [0] }],
      ['Promote the larger child', 'Swap 2 with 9. Choosing 7 would leave a child larger than the new root.', { Heap: [9, 2, 7, 6, 3] }, { Heap: [0, 1] }],
      ['Follow the displaced value', 'At index 1, the children of 2 are at indices 3 and 4. The larger child is 6.', { Heap: [9, 2, 7, 6, 3] }, { Heap: [1, 3] }],
      ['Stop at a leaf', 'Swap 2 with 6. Now 2 has no children and both subtrees satisfy the max-heap rule.', { Heap: [9, 6, 7, 2, 3] }, { Heap: [3] }],
    ],
    quiz: ['In a max-heap, a parent 2 has children 9 and 7. Which child moves up?', '9', '7', 'Neither', 'Only 9 can sit above both 2 and the other child.'],
  },
  'build-heap': {
    lines: [2, 4, 4, 4, 5],
    steps: [
      ['Skip the leaves', 'Build a max-heap from six values. Indices 3 through 5 have no children, so start with the last parent at index 2.', { Heap: [3, 1, 4, 8, 5, 7] }, { Heap: [2] }],
      ['Repair the right subtree', 'The only child of 4 is 7. Move 7 up and leave 4 at the leaf.', { Heap: [3, 1, 7, 8, 5, 4] }, { Heap: [2, 5] }],
      ['Repair the left subtree', 'At index 1, the larger child of 1 is 8. Swap them. Both child subtrees are now heaps.', { Heap: [3, 8, 7, 1, 5, 4] }, { Heap: [1, 3] }],
      ['Sift down from the root', 'Move 8 to the root. The displaced 3 is still smaller than its child 5.', { Heap: [8, 3, 7, 1, 5, 4] }, { Heap: [1, 4] }],
      ['Complete the heap', 'Swap 3 and 5. Most nodes were leaves or close to leaves, which keeps the total work linear.', { Heap: [8, 5, 7, 1, 3, 4] }, { Heap: [1, 4] }],
    ],
    quiz: ['Where does bottom-up heap construction start for six values indexed from 0?', 'Index 2', 'Index 5', 'Index 0', 'The last parent is at floor(6 / 2) − 1. Every later index is a leaf.'],
  },
  'k-largest-elements': {
    lines: [4, 5, 6, 7],
    steps: [
      ['Fill three places', 'Keep the three largest values seen so far in a min-heap. The root is the easiest of the three to beat.', { Stream: [7, 2, 5, 1, 9, 6], Heap: [2, 7, 5] }, { Stream: [0, 1, 2], Heap: [0] }],
      ['Reject a smaller value', 'The next value 1 cannot displace even the smallest retained value, 2.', { Stream: [7, 2, 5, 1, 9, 6], Heap: [2, 7, 5] }, { Stream: [3], Heap: [0] }],
      ['Raise the threshold', 'Replace 2 with 9 and sift it down. Now a new value has to beat 5.', { Stream: [7, 2, 5, 1, 9, 6], Heap: [5, 7, 9] }, { Stream: [4], Heap: [0] }],
      ['Read the survivors', 'The last value 6 replaces 5. The heap contains 6, 7 and 9, with the third-largest value at the root.', { Stream: [7, 2, 5, 1, 9, 6], Heap: [6, 7, 9] }, { Stream: [5], Heap: [0] }],
    ],
    quiz: ['A min-heap keeps the three largest values and currently holds 2, 7 and 5. Which value leaves when 9 arrives?', '2', '7', '5', 'The smallest retained value leaves whenever a larger candidate arrives.'],
  },
  'median-stream': {
    lines: [3, 4, 6, 9],
    steps: [
      ['Start the lower half', 'Put 5 into a max-heap for the lower half. With one item its root is the median.', { Lower: [5], Upper: ['–'], Median: [5] }, { Lower: [0] }],
      ['Split the pair', 'Place 9 in the upper min-heap. With equally sized halves, average their roots.', { Lower: [5], Upper: [9], Median: [7] }, { Lower: [0], Upper: [0] }],
      ['Give the extra item to the lower half', 'The next value 2 belongs below 5. The larger heap now holds the middle item at its root.', { Lower: [5, 2], Upper: [9], Median: [5] }, { Lower: [0] }],
      ['Restore the balance', 'Adding 4 below 5 leaves three items below and one above. Move 5 across, then average 4 and 5.', { Lower: [4, 2], Upper: [5, 9], Median: [4.5] }, { Lower: [0], Upper: [0] }],
    ],
    quiz: ['After reading 5, 9, 2 and 4, what is the median?', '4.5', '5', '7', 'The middle values of 2, 4, 5, 9 are 4 and 5. Their mean is 4.5.'],
  },
  'merge-k-lists': {
    lines: [4, 6, 8, 8, 7],
    steps: [
      ['Compare only the heads', 'Merge [1, 6], [2, 4] and [3, 5]. Each list is sorted, so put only its first value into a min-heap.', { Heap: [1, 2, 3], Output: ['–'] }, { Heap: [0] }],
      ['Advance the winning list', 'Emit 1 and replace it with 6 from the first list. Sift down to expose 2.', { Heap: [2, 6, 3], Output: [1] }, { Heap: [1] }],
      ['Update the next candidate', 'Emit 2 and insert 4 from its list. The smallest remaining head is 3.', { Heap: [3, 6, 4], Output: [1, 2] }, { Heap: [0] }],
      ['Expose the last hidden value', 'Remove 3 and insert 5. Every remaining candidate is now the last item of its list.', { Heap: [4, 6, 5], Output: [1, 2, 3] }, { Heap: [2] }],
      ['Drain the heap', 'Remove each minimum without inserting a successor. The heap held at most three values at any time.', { Heap: ['–'], Output: [1, 2, 3, 4, 5, 6] }, { Output: [3, 4, 5] }],
    ],
    quiz: ['When merging [1, 6], [2, 4] and [3, 5], which value enters the heap after 1 leaves?', '6', '4', '2', 'Only the list that contributed 1 advances. Its next value is 6.'],
  },
  'priority-scheduling': {
    lines: [1, 6, 4, 6],
    steps: [
      ['Define a tie rule', 'Larger numbers mean higher priority. If two jobs tie, the earlier arrival runs first. Each job takes one tick.', { Arrival: ['A', 'B', 'C'], Priority: [2, 5, 5] }, { Priority: [1, 2] }],
      ['Dispatch the root', 'B and C tie at priority 5. Since B arrived first, the max-heap gives B the first tick.', { Waiting: ['C·5', 'A·2'], Run: ['B'] }, { Run: [0] }],
      ['Handle a new arrival', 'Before the second tick, D arrives with priority 8. It rises above C and A in the heap.', { Waiting: ['D·8', 'A·2', 'C·5'], Run: ['B'] }, { Waiting: [0] }],
      ['Finish in priority order', 'D runs at the next tick, followed by C and finally A. Each removal brings the best waiting job to the root.', { Run: ['B', 'D', 'C', 'A'], Priority: [5, 8, 5, 2] }, { Run: [1, 2, 3] }],
    ],
    quiz: ['B and C both have priority 5. With arrival order as the tiebreaker, who runs first if B arrived earlier?', 'B', 'C', 'Both at once', 'The arrival time breaks a priority tie, so the older job B runs first.'],
  },

  // Tries
  'trie-insert': {
    lines: [2, 6, 5, 7],
    steps: [
      ['Start at the root', 'The trie already stores cat. To insert car, look for the first letter c among the root’s children.', { Stored: ['c', 'a', 't', '✓'], Insert: ['c', 'a', 'r'] }, { Insert: [0] }],
      ['Share the prefix', 'Follow the existing c and a edges. Creating a second path for ca would waste space.', { Stored: ['c', 'a', 't', '✓'], Insert: ['c', 'a', 'r'] }, { Stored: [0, 1], Insert: [0, 1] }],
      ['Create one branch', 'The node for ca has a t child but no r. Attach a new r child beside t.', { Prefix: ['c', 'a'], Children: ['t', 'r'] }, { Children: [1] }],
      ['Mark the word boundary', 'Set the end flag at r. Both words are now searchable, and the path for ca alone is still a prefix.', { Cat: ['c', 'a', 't', '✓'], Car: ['c', 'a', 'r', '✓'] }, { Car: [3] }],
    ],
    quiz: ['How many new letter nodes does inserting car require if cat is the only stored word?', '1', '2', '3', 'The c and a nodes already exist. Only r needs a new node.'],
  },
  'trie-search': {
    lines: [1, 5, 6, 6],
    steps: [
      ['Ask for a whole word', 'Only stone is stored. Search for sto by following one edge for each letter.', { Trie: ['s', 't', 'o', 'n', 'e'], Query: ['s', 't', 'o'] }, { Query: [0] }],
      ['Consume each letter', 'The s, t and o edges all exist. The query is exhausted at o.', { Trie: ['s', 't', 'o', 'n', 'e'], Query: ['s', 't', 'o'] }, { Trie: [0, 1, 2] }],
      ['Inspect the end flag', 'The end flag is set only at e. A path ending at o is insufficient for a whole-word match.', { Letter: ['s', 't', 'o', 'n', 'e'], End: ['no', 'no', 'no', 'no', 'yes'] }, { End: [2] }],
      ['Return the result', 'Return false for sto. Following the remaining n and e would complete a different query, stone.', { Query: ['sto', 'stone'], Found: ['false', 'true'] }, { Found: [0] }],
    ],
    quiz: ['If only stone is stored, what does a whole-word lookup for sto return?', 'False', 'True', 'The length 3', 'A complete word must have a terminal flag at its last letter.'],
  },
  'trie-prefix-search': {
    lines: [3, 5, 4, 6],
    steps: [
      ['Read the prefix', 'Does any word start with app? The trie contains apple and apply.', { Apple: ['a', 'p', 'p', 'l', 'e'], Apply: ['a', 'p', 'p', 'l', 'y'] }, { Apple: [0], Apply: [0] }],
      ['Descend twice', 'Follow a then p. Both words share the same node at depth two.', { Path: ['a', 'p'], Remaining: ['p'] }, { Path: [1] }],
      ['Check the repeated letter', 'The p node has another p child. Take that edge to finish the prefix.', { Path: ['a', 'p', 'p'], Next: ['l'] }, { Path: [2] }],
      ['Stop at the prefix', 'Return true without checking for a terminal flag or traversing the remaining letters. Both words begin with app.', { Prefix: ['app'], Matches: ['apple', 'apply'] }, { Prefix: [0] }],
    ],
    quiz: ['Only apple and apply are stored. Does the prefix app exist?', 'Yes', 'No', 'Only after inserting app', 'The three matching edges suffice for a prefix search.'],
  },
  'trie-autocomplete': {
    lines: [2, 6, 8, 7],
    steps: [
      ['Narrow the search', 'Find suggestions for ca in a dictionary containing car, cart, cat and dog. Follow c and a to skip the entire d branch.', { Words: ['car', 'cart', 'cat', 'dog'], Prefix: ['c', 'a'] }, { Words: [0, 1, 2] }],
      ['Emit a terminal prefix', 'Visit children in alphabetical order. The r edge leads to a terminal node, so include car.', { Path: ['c', 'a', 'r'], Found: ['car'] }, { Found: [0] }],
      ['Keep descending', 'A terminal node can have children. Follow t below car to collect cart.', { Path: ['c', 'a', 'r', 't'], Found: ['car', 'cart'] }, { Found: [1] }],
      ['Return to the fork', 'Backtrack to ca and take its t edge. The search has now visited every word beneath ca.', { Path: ['c', 'a', 't'], Found: ['car', 'cart', 'cat'] }, { Found: [2] }],
    ],
    quiz: ['Why keep walking below car during autocomplete for ca?', 'A longer word may begin with car', 'Every result must have four letters', 'A terminal node is a dead end', 'The terminal flag marks car as a word. Its child t also completes cart.'],
  },
  'trie-word-dictionary': {
    lines: [4, 6, 5, 2],
    steps: [
      ['Match a single wildcard', 'Look up .at among bad, cat and cot. The dot may consume exactly one letter at the root.', { Pattern: ['.', 'a', 't'], Children: ['b', 'c'] }, { Pattern: [0] }],
      ['Try the first branch', 'Choose b for the dot and follow a. The only next letter is d, which cannot match t.', { Pattern: ['.', 'a', 't'], Trial: ['b', 'a', 'd'] }, { Trial: [2] }],
      ['Backtrack to the dot', 'Restore the root and try c. The literal a now selects ca, skipping co.', { Pattern: ['.', 'a', 't'], Trial: ['c', 'a'] }, { Trial: [0, 1] }],
      ['Accept a complete match', 'Follow t and check the end flag at cat. One successful branch is enough to answer true.', { Pattern: ['.', 'a', 't'], Trial: ['c', 'a', 't', '✓'] }, { Trial: [2, 3] }],
    ],
    quiz: ['Which word matches .at when a dot consumes exactly one letter?', 'cat', 'at', 'coat', 'The dot consumes c. The remaining letters a and t match literally.'],
  },
  'trie-xor-max-pair': {
    lines: [1, 6, 5, 8],
    steps: [
      ['Encode the candidates', 'Find the maximum XOR among 2, 5 and 3 using three bits. Insert the bit strings into a binary trie.', { Value: [2, 5, 3], Bits: ['010', '101', '011'] }, { Bits: [1] }],
      ['Prefer an opposite bit', 'Query 5, written 101. At the highest bit prefer 0, so the XOR already contributes 4. Both 2 and 3 qualify.', { Query: [1, 0, 1], Two: [0, 1, 0], Three: [0, 1, 1] }, { Two: [0], Three: [0] }],
      ['Decide the lower bits', 'Both candidates have the desired middle bit 1. At the last bit only 2 offers 0, opposite the last bit of 5.', { Query: [1, 0, 1], Two: [0, 1, 0], XOR: [1, 1, 1] }, { Two: [2], XOR: [2] }],
      ['Recognize the upper bound', 'The pair 5 and 2 gives 111 in binary, or 7. No three-bit pair can do better, so this search can stop early.', { Pair: ['5 ⊕ 2', '5 ⊕ 3', '2 ⊕ 3'], XOR: [7, 6, 1] }, { XOR: [0] }],
    ],
    quiz: ['Why prefer an opposite bit at the highest position when maximizing XOR?', 'It outweighs all lower bits combined', 'It makes the result zero', 'It sorts the trie', 'For three bits, 100 is 4 while 011 is only 3.'],
  },

  // Hash tables and rolling fingerprints
  'hash-frequency-count': {
    lines: [1, 4, 3, 5],
    steps: [
      ['Create a counter', 'Count each letter in cacao. Start with an empty map. A missing key has count zero, so the first c gets count one.', { Input: ['c', 'a', 'c', 'a', 'o'], Counts: ['c·1'] }, { Input: [0] }],
      ['Add a second key', 'The first a creates another entry. Each distinct letter has its own counter.', { Input: ['c', 'a', 'c', 'a', 'o'], Counts: ['c·1', 'a·1'] }, { Input: [1], Counts: [1] }],
      ['Reuse existing counters', 'The next c and a already have keys. Increment each stored count in place.', { Input: ['c', 'a', 'c', 'a', 'o'], Counts: ['c·2', 'a·2'] }, { Input: [2, 3], Counts: [0, 1] }],
      ['Check the total', 'Add o with count one. The three counters sum to five, one increment for every input letter.', { Letter: ['c', 'a', 'o'], Count: [2, 2, 1] }, { Count: [2] }],
    ],
    quiz: ['How many distinct counters does a frequency map need for cacao?', '3', '2', '5', 'The keys are c, a and o. Repeated letters share a counter.'],
  },
  'hash-two-sum': {
    lines: [3, 6, 4, 5],
    steps: [
      ['Turn a sum into a lookup', 'Find two distinct indices whose values sum to 10. For the first value 3, look up 10 − 3 = 7 in the empty map.', { Values: [3, 5, 5, 8], Needed: [7] }, { Values: [0] }],
      ['Remember previous positions', 'Store 3 at index 0. The next value 5 needs another 5. Check the map before inserting so a value cannot pair with itself.', { Values: [3, 5, 5, 8], Seen: ['3→0'] }, { Values: [1] }],
      ['Encounter a duplicate', 'Store 5 at index 1. At index 2 the complement is again 5, and this time it is already in the map.', { Values: [3, 5, 5, 8], Seen: ['3→0', '5→1'] }, { Values: [2], Seen: [1] }],
      ['Return the two indices', 'The stored index 1 and current index 2 are different. Their values add to the target, so the search can end.', { Index: [0, 1, 2, 3], Values: [3, 5, 5, 8] }, { Index: [1, 2], Values: [1, 2] }],
    ],
    quiz: ['With zero-based indices, which pair in [3, 5, 5, 8] adds to 10?', '1 and 2', '1 and 1', '0 and 3', 'The two copies of 5 occupy distinct positions 1 and 2.'],
  },
  'hash-group-anagrams': {
    lines: [3, 4, 5, 6],
    steps: [
      ['Choose a canonical key', 'Sort the letters of eat to get aet. Every rearrangement of those letters has the same key.', { Words: ['eat', 'tan', 'tea', 'ant'], aet: ['eat'] }, { Words: [0] }],
      ['Open a new group', 'Sorting tan gives ant. That key differs from aet, so create a separate list.', { Words: ['eat', 'tan', 'tea', 'ant'], aet: ['eat'], ant: ['tan'] }, { Words: [1] }],
      ['Append to an existing list', 'The sorted form of tea is aet. Append the original word to the list that already contains eat.', { Words: ['eat', 'tan', 'tea', 'ant'], aet: ['eat', 'tea'], ant: ['tan'] }, { aet: [1] }],
      ['Collect the groups', 'The final word ant goes into the ant list alongside tan. Return the two lists of original words.', { aet: ['eat', 'tea'], ant: ['tan', 'ant'] }, { ant: [1] }],
    ],
    quiz: ['Using alphabetically sorted letters as keys, which bucket receives tea?', 'aet', 'tea', 'ant', 'Sorting t, e and a gives aet, the same key as eat.'],
  },
  'hash-longest-consecutive': {
    lines: [1, 4, 6, 7],
    steps: [
      ['Build a membership set', 'Find the longest run of consecutive integers regardless of input order. Insert each value into a set to remove the repeated 2.', { Input: [4, 2, 8, 1, 2, 3, 9], Set: [4, 2, 8, 1, 3, 9] }, { Input: [1, 4] }],
      ['Look for missing predecessors', 'Only 8 and 1 lack a predecessor in the set. Starting at these values avoids walking the same run repeatedly.', { Set: [4, 2, 8, 1, 3, 9], Starts: [8, 1] }, { Set: [2, 3] }],
      ['Extend the first run', 'From 8, look up 9 and then 10. The missing 10 ends a run of length two.', { Run: [8, 9], Missing: [10], Best: [2] }, { Run: [1] }],
      ['Compare run lengths', 'From 1, the values 2, 3 and 4 all exist. The first gap is 5, giving a best length of four.', { Run: [1, 2, 3, 4], Missing: [5], Best: [4] }, { Best: [0] }],
    ],
    quiz: ['In the set {1, 2, 3, 4, 8, 9}, why skip 3 as a starting point?', 'Its predecessor 2 exists', 'Its successor 4 exists', 'It is odd', 'A run starting at 1 already reaches 3. Only values without predecessors begin new runs.'],
  },
  'hash-rolling-hash': {
    lines: [5, 7, 8, 9],
    steps: [
      ['Define a window hash', 'Use three digits in base 10, reduced modulo 101. The first window 314 has hash 314 − 303 = 11.', { Digits: [3, 1, 4, 1, 5], Hash: [11] }, { Digits: [0, 1, 2] }],
      ['Remove the leading digit', 'The outgoing 3 contributed 3 × 100. Subtract 300 from 11, then add three copies of 101 to bring the residue back to 14.', { Digits: [3, 1, 4, 1, 5], Residue: [14] }, { Digits: [0] }],
      ['Shift and append', 'Multiply 14 by 10 and add the next digit 1. Reducing 141 modulo 101 gives the new window hash 40.', { Digits: [3, 1, 4, 1, 5], Hash: [40] }, { Digits: [1, 2, 3] }],
      ['Roll once more', 'Remove 100 from 40, leaving 41 modulo 101. Shift and append 5 to get 415, whose hash is 11 again. Distinct windows can collide.', { Window: ['314', '141', '415'], Hash: [11, 40, 11] }, { Hash: [0, 2] }],
    ],
    quiz: ['With base 10 and modulus 101, what is the hash of the window 141?', '40', '11', '14', '141 − 101 leaves a remainder of 40.'],
  },
  'hash-rabin-karp': {
    lines: [3, 6, 6, 7],
    steps: [
      ['Fingerprint the pattern', 'Find 12 in 2312. Read pairs as decimal numbers modulo 11. The pattern 12 has hash 1.', { Text: [2, 3, 1, 2], Pattern: [1, 2], Hash: [1] }, { Pattern: [0, 1] }],
      ['Reject a collision', 'The first window 23 also has hash 1. Comparing its digits with 12 reveals a mismatch, so record no match.', { Text: [2, 3, 1, 2], Window: ['23'], Hash: [1] }, { Text: [0, 1] }],
      ['Skip a different hash', 'Drop 2 and append 1. The window 31 has hash 9. Different hashes rule out a match immediately.', { Text: [2, 3, 1, 2], Window: ['31'], Hash: [9] }, { Text: [1, 2] }],
      ['Verify a real hit', 'The final window has hash 1 and both digits match. Report the starting index 2, counting from zero.', { Text: [2, 3, 1, 2], Window: ['12'], Match: [2] }, { Text: [2, 3] }],
    ],
    quiz: ['Why compare the actual digits when 23 and 12 both hash to 1 modulo 11?', 'Different windows can share a hash', 'Equal hashes always prove a match', 'Only odd numbers can match', 'A matching hash identifies a candidate. Comparing the digits rules out collisions.'],
  },

  // Traversals and shortest paths
  'graph-iterative-dfs': {
    lines: [1, 8, 4, 5, 3],
    steps: [
      ['Put the start vertex on a stack', 'A points to B and C. B points to D. Explore from A with the top of the stack on the right.', { Edges: ['A→B', 'A→C', 'B→D'], Stack: ['A'] }, { Stack: [0] }],
      ['Push neighbors in reverse order', 'Pop and visit A. Push C before B so that B will leave the stack first.', { Stack: ['C', 'B'], Visit: ['A'] }, { Stack: [1] }],
      ['Go deeper', 'Pop B and push its neighbor D. D is now above C, so the search follows the B branch before returning to C.', { Stack: ['C', 'D'], Visit: ['A', 'B'] }, { Stack: [1] }],
      ['Backtrack through the stack', 'Visit D. It has no outgoing edges, leaving C as the only pending vertex.', { Stack: ['C'], Visit: ['A', 'B', 'D'] }, { Visit: [2] }],
      ['Exhaust the reachable vertices', 'Pop C and mark it visited. The stack is empty. On graphs with cycles, skip vertices already visited.', { Stack: ['–'], Visit: ['A', 'B', 'D', 'C'] }, { Visit: [3] }],
    ],
    quiz: ['After visiting A, iterative DFS pushes C and then B. Which vertex comes out next?', 'B', 'C', 'A', 'The stack removes B first because B was the last vertex pushed.'],
  },
  'bellman-ford': {
    lines: [2, 4, 5, 7],
    steps: [
      ['Initialize from A', 'The directed edges, in scan order, are B→C of weight −4, A→C of weight 5 and A→B of weight 2. Only A is reachable initially.', { Vertex: ['A', 'B', 'C'], Distance: [0, '∞', '∞'] }, { Distance: [0] }],
      ['Scan every edge', 'Skip B→C while B is unreachable. The two edges from A set the distances to C and B to 5 and 2.', { Vertex: ['A', 'B', 'C'], Distance: [0, 2, 5] }, { Distance: [1, 2] }],
      ['Revisit the negative edge', 'On the second pass B is reachable. The route A→B→C costs 2 − 4 = −2, improving the direct cost of 5.', { Vertex: ['A', 'B', 'C'], Distance: [0, 2, -2], Route: ['A', 'B', 'C'] }, { Distance: [2] }],
      ['Check for a negative cycle', 'Three vertices require at most two passes for simple paths. A further scan improves nothing, so no reachable negative cycle exists.', { Vertex: ['A', 'B', 'C'], Distance: [0, 2, -2], Updates: [0] }, { Updates: [0] }],
    ],
    quiz: ['If A→B costs 2, B→C costs −4 and A→C costs 5, how far is C from A?', '−2', '5', '6', 'The path through B costs 2 + (−4), which is lower than 5.'],
  },
  'floyd-warshall': {
    lines: [4, 5, 9, 9],
    steps: [
      ['Write the distance matrix', 'Rows are sources and columns are A, B, C. Start with direct edge costs, zero on the diagonal and infinity for missing edges.', { A: [0, 3, 9], B: ['∞', 0, 2], C: [4, '∞', 0] }, { A: [0], B: [1], C: [2] }],
      ['Allow A as a stop', 'For each pair compare the current cost with the cost through A. In particular C→A→B costs 4 + 3 = 7.', { A: [0, 3, 9], B: ['∞', 0, 2], C: [4, 7, 0] }, { C: [1] }],
      ['Allow B as a stop', 'A→B→C costs 3 + 2 = 5, beating the direct edge of weight 9. Update row A, column C.', { A: [0, 3, 5], B: ['∞', 0, 2], C: [4, 7, 0] }, { A: [2] }],
      ['Allow C as a stop', 'B can now reach A via C for 2 + 4 = 6. Every vertex has had a turn as an intermediate, so the matrix holds all shortest distances.', { A: [0, 3, 5], B: [6, 0, 2], C: [4, 7, 0] }, { B: [0] }],
    ],
    quiz: ['A→C costs 9, A→B costs 3 and B→C costs 2. What is the updated A→C entry after allowing B?', '5', '9', '14', 'Choose the smaller of 9 and 3 + 2.'],
  },
  'johnson-algorithm': {
    lines: [1, 2, 5, 7, 9],
    steps: [
      ['Add a temporary source', 'A→B has weight −2, B→C has 4 and A→C has 5. Connect a new source S to each original vertex with a zero-weight edge.', { Edge: ['A→B', 'B→C', 'A→C'], Weight: [-2, 4, 5], FromS: [0, 0, 0] }, { Weight: [0] }],
      ['Compute vertex potentials', 'Bellman–Ford from S finds a cheaper path to B via A. Use the resulting distances as potentials h. A negative cycle would stop the algorithm.', { Vertex: ['A', 'B', 'C'], h: [0, -2, 0] }, { h: [1] }],
      ['Remove negative weights', 'Replace each weight by w + h(source) − h(destination). A→B becomes 0 and B→C becomes 2. All edges are now nonnegative.', { Edge: ['A→B', 'B→C', 'A→C'], Before: [-2, 4, 5], After: [0, 2, 5] }, { After: [0, 1] }],
      ['Run Dijkstra from each vertex', 'Remove S and compute shortest paths using the new weights. The route A→B→C now costs 2. Columns are A, B, C.', { A: [0, 0, 2], B: ['∞', 0, 2], C: ['∞', '∞', 0] }, { A: [2] }],
      ['Restore original costs', 'Subtract the start potential and add the end potential to each finite distance. A→B returns to −2, while A→C stays at 2.', { A: [0, -2, 2], B: ['∞', 0, 4], C: ['∞', '∞', 0] }, { A: [1], B: [2] }],
    ],
    quiz: ['An edge A→B costs −2, with h(A) = 0 and h(B) = −2. What is its new weight?', '0', '−4', '2', 'The new weight is −2 + 0 − (−2) = 0.'],
  },
  spfa: {
    lines: [4, 10, 9, 10, 9],
    steps: [
      ['Queue the source', 'Use edges A→B of weight 6, A→C of weight 2, C→B of weight −1 and B→D of weight 3. Track distances in A, B, C, D order.', { Distance: [0, '∞', '∞', '∞'], Queue: ['A'] }, { Queue: [0] }],
      ['Queue improved neighbors', 'Remove A and relax its outgoing edges. Both B and C improve, so enqueue them for later work.', { Distance: [0, 6, 2, '∞'], Queue: ['B', 'C'] }, { Distance: [1, 2] }],
      ['Propagate the first estimate', 'Removing B gives D its first finite estimate, 6 + 3 = 9. Enqueue D behind C.', { Distance: [0, 6, 2, 9], Queue: ['C', 'D'] }, { Distance: [3] }],
      ['Return a vertex to the queue', 'C improves B from 6 to 2 − 1 = 1. Since B has already left the queue, enqueue it again.', { Distance: [0, 1, 2, 9], Queue: ['D', 'B'] }, { Distance: [1], Queue: [1] }],
      ['Propagate the improvement', 'D has no outgoing edges. Processing B again reduces D to 4. One more visit to D empties the queue.', { Distance: [0, 1, 2, 4], Queue: ['–'] }, { Distance: [3] }],
    ],
    quiz: ['Why can SPFA enqueue a vertex B a second time?', 'Its distance improved after it left the queue', 'Every vertex must run twice', 'It has no outgoing edges', 'A better estimate at B may improve the distances of its neighbors.'],
  },
  boruvka: {
    lines: [1, 9, 10, 10],
    steps: [
      ['Begin with four components', 'The undirected graph has edges AB, CD, BC and AD. Each vertex starts in its own component and chooses its cheapest outgoing edge.', { Edge: ['AB', 'CD', 'BC', 'AD'], Cost: [1, 2, 4, 7] }, { Cost: [0, 1] }],
      ['Deduplicate choices', 'A and B both choose AB. C and D both choose CD. Add each chosen edge only once.', { Vertex: ['A', 'B', 'C', 'D'], Choice: ['AB', 'AB', 'CD', 'CD'], Tree: ['AB', 'CD'] }, { Tree: [0, 1] }],
      ['Contract the components', 'The components AB and CD can connect via BC for 4 or AD for 7. Edges already inside a component are ignored.', { Groups: ['AB', 'CD'], Crossing: ['BC·4', 'AD·7'] }, { Crossing: [0] }],
      ['Finish the spanning tree', 'Add BC. All four vertices are connected by three edges with total weight 1 + 2 + 4 = 7.', { Tree: ['AB', 'CD', 'BC'], Cost: [1, 2, 4], Total: [7] }, { Tree: [2] }],
    ],
    quiz: ['Two components have crossing edges of weights 4 and 7. Which does Borůvka choose?', 'The edge of weight 4', 'The edge of weight 7', 'Both edges', 'Each component selects its cheapest outgoing edge. Here both select the same edge.'],
  },

  // Ordering and connectivity
  'topological-kahn': {
    lines: [1, 8, 9, 10],
    steps: [
      ['Count prerequisites', 'A and B must finish before C. C must finish before D. Count incoming edges in A, B, C, D order and enqueue all vertices with zero incoming edges.', { Edge: ['A→C', 'B→C', 'C→D'], Degree: [0, 0, 2, 1], Ready: ['A', 'B'] }, { Degree: [0, 1] }],
      ['Remove one dependency', 'Emit A and remove A→C. C still has one prerequisite, so it must wait.', { Order: ['A'], Degree: ['–', 0, 1, 1], Ready: ['B'] }, { Degree: [2] }],
      ['Release a waiting vertex', 'Emit B. Removing B→C drops the incoming count of C to zero. Enqueue C.', { Order: ['A', 'B'], Degree: ['–', '–', 0, 1], Ready: ['C'] }, { Degree: [2], Ready: [0] }],
      ['Finish the order', 'Emit C to release D, then emit D. All vertices were processed. If the queue emptied with vertices left, they would include a directed cycle.', { Order: ['A', 'B', 'C', 'D'], Ready: ['–'] }, { Order: [2, 3] }],
    ],
    quiz: ['A and B both point to C. After removing only A, how many incoming edges remain at C?', '1', '0', '2', 'Removing A→C leaves B→C, so C still has to wait.'],
  },
  'topological-dfs': {
    lines: [6, 8, 4, 10],
    steps: [
      ['Follow dependencies to a leaf', 'For edges A→B, A→C, B→D and C→D, explore B before C. Descend from A through B to D.', { Edges: ['A→B', 'A→C', 'B→D', 'C→D'], Active: ['A', 'B', 'D'] }, { Active: [2] }],
      ['Record vertices on exit', 'D has no outgoing edges. Record D first, then B because its only child has finished.', { Active: ['A'], Finished: ['D', 'B'] }, { Finished: [0, 1] }],
      ['Skip a finished child', 'From A visit C. Its edge leads to the already finished D, so finish C, then A. An edge to an active ancestor would signal a cycle.', { Active: ['–'], Finished: ['D', 'B', 'C', 'A'] }, { Finished: [2, 3] }],
      ['Reverse the finish order', 'Reading the list backwards places each source before its destination. B and C can trade places because neither depends on the other.', { Finished: ['D', 'B', 'C', 'A'], Order: ['A', 'C', 'B', 'D'] }, { Order: [0, 3] }],
    ],
    quiz: ['In a DAG with only A→B, A→C, B→D and C→D, which vertex must come last?', 'D', 'A', 'C', 'D must follow B and C, both of which follow A.'],
  },
  'union-find': {
    lines: [1, 6, 3, 10],
    steps: [
      ['Make four sets', 'Every vertex initially points to itself. A find operation follows parents until it reaches a vertex that is its own parent.', { Vertex: ['A', 'B', 'C', 'D'], Parent: ['A', 'B', 'C', 'D'] }, { Parent: [0, 1, 2, 3] }],
      ['Unite two pairs', 'Join A with B and C with D. For ties, choose the first root in each pair as the parent.', { Vertex: ['A', 'B', 'C', 'D'], Parent: ['A', 'A', 'C', 'C'] }, { Parent: [1, 3] }],
      ['Join by representative', 'To unite B and D, find their roots A and C. Link C to A to merge the two whole sets at once.', { Vertex: ['A', 'B', 'C', 'D'], Parent: ['A', 'A', 'A', 'C'] }, { Parent: [2] }],
      ['Test membership', 'Following D→C→A and B→A reaches the same root. Point D directly at A to shorten its future lookups.', { Vertex: ['A', 'B', 'C', 'D'], Parent: ['A', 'A', 'A', 'A'] }, { Parent: [3] }],
    ],
    quiz: ['Start with four separate sets A, B, C and D. After joining A with B and C with D, how many sets remain?', '2', '3', '1', 'The first union forms AB and the second forms CD. These two groups are still separate.'],
  },
  'dsu-ops': {
    lines: [8, 10, 4, 3],
    steps: [
      ['Compare the two ranks', 'Roots 1 and 3 each have rank one. Node 2 belongs to 1 and node 4 belongs to 3. Join the two sets by rank.', { Node: [1, 2, 3, 4], Parent: [1, 1, 3, 3], Rank: [1, 0, 1, 0] }, { Rank: [0, 2] }],
      ['Break the tie', 'Make 1 the parent of 3. Equal ranks allow a taller tree, so raise the winning rank from one to two.', { Node: [1, 2, 3, 4], Parent: [1, 1, 1, 3], Rank: [2, 0, 1, 0] }, { Parent: [2], Rank: [0] }],
      ['Find the representative', 'To find 4, follow its parent 3 and then 1. The search stops at 1 because it is its own parent.', { Path: [4, 3, 1], Root: [1] }, { Path: [2] }],
      ['Flatten the path', 'Rewrite the parent of 4 to point straight to 1. Ranks stay unchanged. They give an upper bound on height even after paths get shorter.', { Node: [1, 2, 3, 4], Parent: [1, 1, 1, 1], Rank: [2, 0, 1, 0] }, { Parent: [3] }],
    ],
    quiz: ['When two roots of rank one are united by rank, what rank does the winning root get?', '2', '1', '0', 'The winner gains one rank when the two ranks tie.'],
  },
  'connected-components': {
    lines: [4, 6, 5, 8],
    steps: [
      ['Scan for an unvisited vertex', 'Six vertices have three undirected edges AB, BC and DE. Start a search from A and give every reached vertex label 1.', { Vertices: ['A', 'B', 'C', 'D', 'E', 'F'], Edges: ['AB', 'BC', 'DE'] }, { Vertices: [0] }],
      ['Finish one search', 'From A, reach B and then C. Their neighbors lead only to vertices already in this component.', { Vertex: ['A', 'B', 'C', 'D', 'E', 'F'], Label: [1, 1, 1, '–', '–', '–'] }, { Label: [0, 1, 2] }],
      ['Restart at D', 'D is the next unvisited vertex. Its only edge leads to E, so both receive label 2.', { Vertex: ['A', 'B', 'C', 'D', 'E', 'F'], Label: [1, 1, 1, 2, 2, '–'] }, { Label: [3, 4] }],
      ['Count the isolated vertex', 'F has no neighbors. Its search still creates a component, bringing the total to three.', { Vertex: ['A', 'B', 'C', 'D', 'E', 'F'], Label: [1, 1, 1, 2, 2, 3] }, { Label: [5] }],
    ],
    quiz: ['With vertices A through F and only undirected edges AB, BC and DE, how many components are there?', '3', '2', '4', 'ABC, DE and the isolated F form three separate groups.'],
  },
  'strongly-connected-components': {
    lines: [1, 1, 6, 8],
    steps: [
      ['Look for two-way reachability', 'The graph has two pairs joined by a one-way link. Vertices share a strongly connected component only when each can reach the other.', { Edges: ['A↔B', 'B→C', 'C↔D'] }, { Edges: [1] }],
      ['Walk forward from A', 'A reaches B, crosses to C and then reaches D. A single forward search includes all four vertices.', { Forward: ['A', 'B', 'C', 'D'] }, { Forward: [2, 3] }],
      ['Ask who can return', 'Reverse the edges and search from A. Only A and B are reachable now, so only those vertices could reach A in the original graph.', { Forward: ['A', 'B', 'C', 'D'], Reverse: ['A', 'B'] }, { Reverse: [0, 1] }],
      ['Group mutual matches', 'The intersection gives AB. C and D form the second component. To find all groups in linear time, process the reverse graph in decreasing DFS finish order.', { First: ['A', 'B'], Second: ['C', 'D'], Link: ['AB→CD'] }, { Second: [0, 1] }],
    ],
    quiz: ['With A↔B, B→C and C↔D as the only links, why are B and C in different strong components?', 'C cannot reach B', 'B cannot reach C', 'D can reach C', 'The link B→C has no return path from C to B.'],
  },
  kosaraju: {
    lines: [3, 4, 8, 7],
    steps: [
      ['Run the first DFS', 'Follow A→B→C→D in a graph where B also points to A and D points to C. Record each vertex when the search exits it.', { Edges: ['A↔B', 'B→C', 'C↔D'], Finished: ['D', 'C', 'B', 'A'] }, { Finished: [3] }],
      ['Reverse every edge', 'The two-way pairs stay the same. The one-way edge B→C becomes C→B. Process vertices in reverse finishing order.', { Reversed: ['A↔B', 'C→B', 'C↔D'], Order: ['A', 'B', 'C', 'D'] }, { Reversed: [1] }],
      ['Collect the first component', 'Search from A on the reversed graph. The traversal reaches B but cannot cross from B to C. Mark both vertices together.', { First: ['A', 'B'], Unseen: ['C', 'D'] }, { First: [0, 1] }],
      ['Search from the next unseen vertex', 'Skip B and start at C. This search reaches D. Ignore the edge to B because its component was already assigned.', { First: ['A', 'B'], Second: ['C', 'D'] }, { Second: [0, 1] }],
    ],
    quiz: ['If the first DFS finishes vertices in order D, C, B, A, where does Kosaraju start its second pass?', 'A', 'D', 'B', 'The second pass begins with the last vertex to finish in the first pass.'],
  },
  tarjan: {
    lines: [2, 9, 8, 9],
    steps: [
      ['Assign discovery indices', 'Follow A→B→C with an extra edge B→A. Push each vertex as it is discovered. Its low-link value starts at its own index.', { Stack: ['A', 'B', 'C'], Index: [0, 1, 2], Low: [0, 1, 2] }, { Low: [2] }],
      ['Pop a singleton', 'C has no outgoing edges. Its low-link equals its discovery index, so pop C as a complete component.', { Stack: ['A', 'B'], Low: [0, 1], Found: ['C'] }, { Found: [0] }],
      ['Follow a link to an active vertex', 'The edge B→A points to a vertex still on the stack. Lower the low-link of B to the discovery index of A, zero. B stays on the stack.', { Stack: ['A', 'B'], Index: [0, 1], Low: [0, 0] }, { Low: [1] }],
      ['Close the component at its root', 'After returning to A, its low-link still equals its index. Pop through A, collecting B and A in the same component.', { Stack: ['–'], First: ['C'], Second: ['B', 'A'] }, { Second: [0, 1] }],
    ],
    quiz: ['In Tarjan’s DFS with A→B, B→C and B→A, which vertex forms a component alone?', 'C', 'B', 'A', 'C cannot return to either predecessor. A and B can reach each other.'],
  },

  // Cycle detection
  'cycle-undirected-dfs': {
    lines: [9, 4, 5, 6],
    steps: [
      ['Choose a root', 'Search the undirected triangle AB, BC, CA. Start at A and follow the edge to B, recording A as its parent.', { Edges: ['AB', 'BC', 'CA'], Path: ['A', 'B'] }, { Edges: [0] }],
      ['Ignore the incoming edge', 'B lists A as a neighbor. This is the very edge just used to enter B, so skip it and continue to C.', { Path: ['A', 'B', 'C'], Parent: ['–', 'A', 'B'] }, { Parent: [2] }],
      ['Find another visited neighbor', 'C skips its parent B but also sees the visited A. The edge CA differs from the edge used to enter C.', { Vertex: ['C'], Parent: ['B'], Neighbor: ['A'] }, { Neighbor: [0] }],
      ['Close the cycle', 'Combine the search path A→B→C with the extra edge back to A. All three edges are distinct.', { Cycle: ['A', 'B', 'C', 'A'] }, { Cycle: [0, 3] }],
    ],
    quiz: ['In a simple undirected DFS, why skip the edge back to the parent?', 'It is the same edge just traversed', 'The parent is always unvisited', 'Parent vertices have no neighbors', 'Each undirected edge appears at both endpoints. Walking it twice does not establish a cycle.'],
  },
  'cycle-directed-dfs': {
    lines: [4, 7, 3, 2],
    steps: [
      ['Distinguish active and finished', 'A points to B and C. B points to D. C points to D and to A. Start at A and explore B first.', { Edges: ['A→B', 'A→C', 'B→D', 'C→D', 'C→A'], Active: ['A'] }, { Edges: [0, 2] }],
      ['Finish the first branch', 'D has no outgoing edge. Finish D and then B. They remain visited but leave the active path.', { Active: ['A'], Finished: ['D', 'B'] }, { Finished: [0, 1] }],
      ['Ignore a completed target', 'Visit C from A. Its edge to D reaches an already finished vertex, which does not close the current path.', { Active: ['A', 'C'], Finished: ['D', 'B'], Edge: ['C→D'] }, { Finished: [0] }],
      ['Detect a back edge', 'The next edge C→A points to an active ancestor. The directed path A→C can now return to A, proving a cycle.', { Active: ['A', 'C'], Edge: ['C→A'], Cycle: ['A', 'C', 'A'] }, { Active: [0], Cycle: [2] }],
    ],
    quiz: ['With A→C on the active DFS path and D already finished, which edge from C proves a cycle?', 'C→A', 'C→D', 'Neither edge', 'An edge back to active A closes A→C→A. An edge to a finished vertex alone proves nothing.'],
  },
  'cycle-union-find': {
    lines: [1, 5, 5, 4],
    steps: [
      ['Start without edges', 'Process undirected edges AB, CD, BC and AD in order. Each vertex begins as its own component.', { Edges: ['AB', 'CD', 'BC', 'AD'], Groups: ['A', 'B', 'C', 'D'] }, { Edges: [0] }],
      ['Merge disjoint pairs', 'A and B have different representatives, as do C and D. The first two edges each merge two groups.', { Edges: ['AB', 'CD', 'BC', 'AD'], Groups: ['AB', 'CD'] }, { Edges: [0, 1] }],
      ['Connect the two groups', 'B and C still have different roots. Union joins all four vertices, leaving a single tree.', { Edges: ['AB', 'CD', 'BC', 'AD'], Groups: ['ABCD'] }, { Edges: [2] }],
      ['Catch the redundant edge', 'A and D now share a root. They already have a path through B and C, so adding AD would close a cycle.', { Edge: ['AD'], Path: ['A', 'B', 'C', 'D', 'A'] }, { Path: [0, 4] }],
    ],
    quiz: ['Process AB, CD, BC, AD as undirected edges. Which edge first closes a cycle?', 'AD', 'BC', 'CD', 'A and D already share a component via AB, BC and CD when AD arrives.'],
  },
  'cycle-floyd': {
    lines: [1, 4, 3, 5, 9],
    steps: [
      ['Start both pointers at A', 'The list goes A→B→C→D→E and then back to C. The slow pointer takes one hop per round and the fast pointer takes two.', { List: ['A', 'B', 'C', 'D', 'E', '↺C'], Slow: ['A'], Fast: ['A'] }, { List: [0] }],
      ['Separate the pointers', 'After one round slow is at B and fast is at C. Compare only after moving, since they started together.', { List: ['A', 'B', 'C', 'D', 'E', '↺C'], Slow: ['B'], Fast: ['C'] }, { List: [1, 2] }],
      ['Enter the loop', 'Slow reaches C while fast goes from C through D to E. Both pointers now travel around the same three-node loop.', { List: ['A', 'B', 'C', 'D', 'E', '↺C'], Slow: ['C'], Fast: ['E'] }, { List: [2, 4] }],
      ['Meet inside the loop', 'Fast takes E→C→D while slow moves from C to D. Their meeting proves a cycle.', { List: ['A', 'B', 'C', 'D', 'E', '↺C'], Slow: ['D'], Fast: ['D'] }, { List: [3] }],
      ['Locate the entry', 'Reset one pointer to A and advance both one hop per round. Their paths A→B→C and D→E→C meet at the loop entry C.', { First: ['A', 'B', 'C'], Second: ['D', 'E', 'C'] }, { First: [2], Second: [2] }],
    ],
    quiz: ['On A→B→C→D→E→C, start both pointers at A. Where do the one-hop and two-hop pointers first meet after moving?', 'D', 'C', 'E', 'Three slow hops reach D. Six fast hops travel A→B→C→D→E→C→D.'],
  },

  // Network flow
  'ford-fulkerson': {
    lines: [1, 3, 7, 9],
    steps: [
      ['Start with unit capacities', 'Send flow from S to T. Every directed edge can carry one unit. A and B each have their own link to the sink.', { Edge: ['S→A', 'S→B', 'A→B', 'A→T', 'B→T'], Free: [1, 1, 1, 1, 1] }, { Edge: [0, 2, 4] }],
      ['Choose an augmenting path', 'Send one unit along S→A→B→T. Those edges fill up. The remaining forward edges S→B and A→T are disconnected.', { Edge: ['S→A', 'S→B', 'A→B', 'A→T', 'B→T'], Free: [0, 1, 0, 1, 0], Flow: [1] }, { Free: [1, 3] }],
      ['Use a reverse edge', 'Flow on A→B creates one unit of reverse capacity B→A. Follow S→B→A→T in the residual graph to undo the detour through B.', { Path: ['S', 'B', 'A', 'T'], Capacity: [1, 1, 1] }, { Path: [1, 2], Capacity: [1] }],
      ['Read the final flow', 'One unit now travels through A and one through B. No flow remains on A→B. Both edges leaving S are full, so the maximum is two.', { Edge: ['S→A', 'S→B', 'A→B', 'A→T', 'B→T'], Used: [1, 1, 0, 1, 1], Flow: [2] }, { Used: [2], Flow: [0] }],
    ],
    quiz: ['After sending one unit along A→B, what does a residual edge B→A of capacity one allow?', 'Cancel that unit of flow', 'Double the original capacity', 'Delete both vertices', 'A reverse edge lets a later path redirect flow assigned earlier.'],
  },
  'edmonds-karp': {
    lines: [3, 4, 3, 9],
    steps: [
      ['Search by edge count', 'Find maximum flow from S to T using breadth-first search. There is a direct edge of capacity 1 and a longer route through A and B.', { Edge: ['S→T', 'S→A', 'A→B', 'B→T'], Free: [1, 4, 3, 5] }, { Edge: [0] }],
      ['Use the shortest path', 'BFS reaches T in one hop. Send one unit directly, even though the longer path can carry more.', { Path: ['S', 'T'], Free: [0, 4, 3, 5], Flow: [1] }, { Free: [0] }],
      ['Repeat BFS on residual edges', 'The direct edge is full. The next reachable path is S→A→B→T, whose bottleneck is the edge A→B of capacity 3.', { Path: ['S', 'A', 'B', 'T'], Capacity: [4, 3, 5] }, { Capacity: [1] }],
      ['Check reachability again', 'Send three more units. A remains reachable from S, but the full edge A→B blocks T. The maximum flow is four.', { Edge: ['S→T', 'S→A', 'A→B', 'B→T'], Free: [0, 1, 0, 2], Flow: [4] }, { Free: [0, 2] }],
    ],
    quiz: ['BFS can use S→T with capacity 1 or S→A→B→T with capacity 3. Which path does Edmonds–Karp choose first?', 'S→T', 'S→A→B→T', 'Both at once', 'Edmonds–Karp chooses a shortest residual path by number of edges.'],
  },
  dinics: {
    lines: [4, 9, 4, 9],
    steps: [
      ['Build levels with BFS', 'From S, vertices A and B are one edge away and T is two edges away. A→B stays on the same level, so exclude it for this phase.', { Edge: ['S→A', 'S→B', 'A→T', 'B→T', 'A→B'], Capacity: [3, 1, 2, 2, 1], Levels: ['S·0', 'A·1', 'B·1', 'T·2'] }, { Edge: [4] }],
      ['Push through the level graph', 'DFS sends two units along S→A→T and one along S→B→T. Every shortest path is now blocked by a saturated edge.', { Edge: ['S→A', 'S→B', 'A→T', 'B→T', 'A→B'], Free: [1, 0, 0, 1, 1], Flow: [3] }, { Free: [1, 2] }],
      ['Build fresh levels', 'A new BFS reaches B through A. The edge A→B now advances one level, opening a longer route to T.', { Levels: ['S·0', 'A·1', 'B·2', 'T·3'], Path: ['S', 'A', 'B', 'T'] }, { Path: [1, 2] }],
      ['Block the longer path', 'Push the last unit along S→A→B→T. All four units leaving S are used, and the next BFS cannot reach the sink.', { Edge: ['S→A', 'S→B', 'A→T', 'B→T', 'A→B'], Used: [3, 1, 2, 2, 1], Flow: [4] }, { Flow: [0] }],
    ],
    quiz: ['If A and B are both on level 1, can Dinic use A→B in the current level graph?', 'No', 'Yes, for any positive capacity', 'Only if the edge is saturated', 'An allowed edge must advance exactly one level.'],
  },
  'push-relabel': {
    lines: [3, 9, 7, 9, 7],
    steps: [
      ['Create a preflow', 'S→A has capacity 5 and A→T has capacity 3. Set the source height to the vertex count, three. Saturate S→A so A holds five units of excess.', { Vertex: ['S', 'A', 'T'], Height: [3, 0, 0], Excess: [-5, 5, 0] }, { Excess: [1] }],
      ['Raise the active vertex', 'A can push only to a neighbor exactly one level lower. Set its height to one plus the minimum residual neighbor height, which belongs to T.', { Vertex: ['S', 'A', 'T'], Height: [3, 1, 0], Excess: [-5, 5, 0] }, { Height: [1] }],
      ['Send flow downhill', 'Push three units from A to T, saturating that edge. A still has two units to discharge.', { Vertex: ['S', 'A', 'T'], Height: [3, 1, 0], Excess: [-5, 2, 3] }, { Excess: [1, 2] }],
      ['Relabel above the source', 'The only remaining residual neighbor of A is S, at height three. Raise A to height four.', { Vertex: ['S', 'A', 'T'], Height: [3, 4, 0], Excess: [-5, 2, 3] }, { Height: [1] }],
      ['Return unused excess', 'Push two units back to S along the reverse edge. No internal vertex has excess. The sink has received the maximum of three.', { Vertex: ['S', 'A', 'T'], Height: [3, 4, 0], Excess: [-3, 0, 3] }, { Excess: [1, 2] }],
    ],
    quiz: ['If A receives 5 units from S and sends 3 to T, what is its remaining excess?', '2', '3', '5', 'Excess equals inflow minus outflow, which is 5 − 3 = 2.'],
  },
  'min-cut-max-flow': {
    lines: [1, 2, 7, 8],
    steps: [
      ['Route two independent paths', 'The route S→A→T can carry two units. S→B→T can carry three. Together these paths give a feasible flow of five.', { Edge: ['S→A', 'A→T', 'S→B', 'B→T'], Capacity: [4, 2, 3, 6], Used: [2, 2, 3, 3] }, { Used: [1, 2] }],
      ['Find the reachable side', 'Follow residual edges from S. A is reachable using spare capacity, but S→B and A→T are full. Neither B nor T can be reached.', { Edge: ['S→A', 'A→T', 'S→B', 'B→T'], Free: [2, 0, 0, 3], Reach: ['S', 'A'] }, { Free: [1, 2] }],
      ['Identify the cut edges', 'Separate the reachable side S, A from the other side B, T. Count original edges directed across this boundary from the source side.', { Source: ['S', 'A'], Sink: ['B', 'T'], Crossing: ['A→T', 'S→B'] }, { Crossing: [0, 1] }],
      ['Match the upper bound', 'The cut capacity is 2 + 3 = 5. Every flow must cross the cut, so the flow of five is maximum and this cut is minimum.', { Cut: [2, 3], Capacity: [5], Flow: [5] }, { Capacity: [0], Flow: [0] }],
    ],
    quiz: ['A cut has two outgoing edges of capacities 2 and 3. A feasible flow carries 5 units. What is the maximum flow?', '5', '3', 'More than 5', 'The flow already attains the upper bound given by the cut.'],
  },

  // Range queries
  'segment-tree-ops': {
    lines: [1, 6, 6, 10],
    steps: [
      ['Build upward in pairs', 'Store the values as leaves indexed 0 through 3. Each parent holds the sum of its two children.', { Leaves: [2, 5, 1, 4], Pairs: [7, 5], Root: [12] }, { Pairs: [0, 1] }],
      ['Split a partial overlap', 'Query the inclusive range 1 through 3. The right pair lies entirely inside, so take its stored sum 5. Descend into the left pair.', { Leaves: [2, 5, 1, 4], Pairs: [7, 5], Root: [12] }, { Leaves: [1], Pairs: [1] }],
      ['Combine disjoint pieces', 'Take only index 1 from the left half. It contributes 5 alongside the right pair’s 5, giving 10.', { Part: ['1', '2–3'], Sum: [5, 5], Answer: [10] }, { Answer: [0] }],
      ['Repair a single path', 'Change index 2 from 1 to 6. Only the right pair and the root need recomputing. The same query now returns 5 + 10 = 15.', { Leaves: [2, 5, 6, 4], Pairs: [7, 10], Root: [17] }, { Leaves: [2], Pairs: [1], Root: [0] }],
    ],
    quiz: ['For [2, 5, 1, 4], what is the inclusive sum at indices 1 through 3, counting from zero?', '10', '12', '5', 'The requested range consists of 5, 1 and 4. The first value 2 is outside.'],
  },
  'segment-tree-lazy': {
    lines: [3, 2, 13, 15],
    steps: [
      ['Start with range sums', 'Add 3 to indices 0 and 1 in a four-element array. Each pair has a stored sum and a pending addition for its children.', { Leaves: [2, 4, 1, 5], Sums: [6, 6], Pending: [0, 0] }, { Leaves: [0, 1] }],
      ['Defer the child updates', 'The left pair is fully covered. Increase its sum by 2 × 3 and record a pending addition of 3. The stored leaves can wait.', { Leaves: [2, 4, 1, 5], Sums: [12, 6], Pending: [3, 0] }, { Sums: [0], Pending: [0] }],
      ['Use a complete segment directly', 'The root now stores 12 + 6 = 18. A sum query over the whole array can return this value without touching the leaves.', { Root: [18], Sums: [12, 6], Pending: [3, 0] }, { Root: [0] }],
      ['Push before descending', 'To query only index 1, pass the pending 3 to both left leaves and clear the tag. The requested value is now 7.', { Leaves: [5, 7, 1, 5], Sums: [12, 6], Pending: [0, 0] }, { Leaves: [1], Pending: [0] }],
    ],
    quiz: ['A segment contains 2 and 4. After adding 3 to both values, what sum should its lazy tree node store?', '12', '9', '6', 'The sum changes by the increment times the segment length, so 6 + 3 × 2 = 12.'],
  },
  'rurq-fenwick': {
    lines: [6, 4, 9, 10],
    steps: [
      ['Mark both boundaries', 'Begin with five zeros. Add 3 to positions 2 through 4 using one-based indices. A difference of +3 starts the change and −3 at position 5 ends it.', { Index: [1, 2, 3, 4, 5], Delta: [0, 3, 0, 0, -3] }, { Delta: [1, 4] }],
      ['Store two kinds of change', 'Feed each difference into the first Fenwick tree. For the second tree, multiply each difference by (index − 1), giving 3 × 1 and −3 × 4.', { Index: [1, 2, 3, 4, 5], Delta: [0, 3, 0, 0, -3], Weighted: [0, 3, 0, 0, -12] }, { Weighted: [1, 4] }],
      ['Compute a prefix sum', 'At index i, multiply the first tree’s prefix by i and subtract the second tree’s prefix. At 4 that gives 4 × 3 − 3 = 9.', { Index: [1, 2, 3, 4, 5], Values: [0, 3, 3, 3, 0], Prefix: [0, 3, 6, 9, 9] }, { Prefix: [3] }],
      ['Subtract the earlier prefix', 'Query positions 3 through 4. Subtract the prefix ending at 2 from the prefix ending at 4 to obtain 9 − 3 = 6.', { Values: [0, 3, 3, 3, 0], Prefix: [0, 3, 6, 9, 9], Sum: [6] }, { Values: [2, 3], Prefix: [1, 3] }],
    ],
    quiz: ['After adding 3 to one-based positions 2 through 4, where does the cancelling −3 go in the difference array?', 'Position 5', 'Position 4', 'Position 2', 'The change ends immediately after the inclusive right boundary, at 4 + 1.'],
  },

  // Advanced graphs
  'eulerian-path': {
    lines: [1, 9, 8, 9, 10],
    steps: [
      ['Choose an odd-degree endpoint', 'Undirected edges AB, BC, CA and AD form a triangle with a tail. A and D have odd degree, so start at A and expect to finish at D.', { Vertex: ['A', 'B', 'C', 'D'], Degree: [3, 2, 2, 1], Edges: ['AB', 'BC', 'CA', 'AD'] }, { Degree: [0, 3] }],
      ['Reach a dead end early', 'Use AD first. D has no unused edge, so pop it from the walk stack and record it in reverse order.', { Stack: ['A'], Unused: ['AB', 'BC', 'CA'], Reverse: ['D'] }, { Reverse: [0] }],
      ['Splice in the triangle', 'A still has unused edges. Follow A→B→C→A, removing each edge as it is used.', { Stack: ['A', 'B', 'C', 'A'], Unused: ['–'], Reverse: ['D'] }, { Stack: [1, 2, 3] }],
      ['Unwind the stack', 'Every remaining vertex has exhausted its edges. Pop A, C, B and A in order, appending each to the reverse walk.', { Stack: ['–'], Reverse: ['D', 'A', 'C', 'B', 'A'] }, { Reverse: [1, 2, 3, 4] }],
      ['Read the walk forward', 'Reverse the recorded sequence. The walk starts at A, ends at D and uses every edge exactly once, even though it revisits A.', { Walk: ['A', 'B', 'C', 'A', 'D'], Used: ['AB', 'BC', 'CA', 'AD'] }, { Walk: [0, 3] }],
    ],
    quiz: ['For undirected edges AB, BC, CA and AD, which vertices must be the two ends of an Eulerian trail?', 'A and D', 'B and C', 'A and C', 'Only A and D have odd degree. Every intermediate visit uses a pair of edges.'],
  },
  'tsp-dp': {
    lines: [1, 3, 8, 7, 10],
    steps: [
      ['Fix the starting city', 'Start at A. The symmetric costs are AB = 2, AC = 5, BC = 1, AD = 3, BD = 6 and CD = 2. A state records the visited subset and the final city.', { Edge: ['AB', 'AC', 'BC', 'AD', 'BD', 'CD'], Cost: [2, 5, 1, 3, 6, 2] }, { Cost: [0, 1, 3] }],
      ['Seed one-city subsets', 'Use bits 1, 2 and 4 for B, C and D. The cheapest path from A visiting only one other city is its direct edge.', { Mask: ['001', '010', '100'], End: ['B', 'C', 'D'], Cost: [2, 5, 3] }, { Cost: [0] }],
      ['Extend a subset', 'For mask 011, paths visit B and C. Ending at C costs AB + BC = 3. Ending at B costs AC + CB = 6.', { Mask: ['011', '011'], End: ['C', 'B'], Cost: [3, 6] }, { Cost: [0] }],
      ['Choose a final predecessor', 'For mask 111 ending at D, compare arriving via C for 3 + 2 and via B for 6 + 6. Keep the cheaper state, 5.', { Via: ['C', 'B'], Cost: [5, 12], End: ['D'] }, { Cost: [0] }],
      ['Close each candidate tour', 'Add the edge back to A to each best full-subset path. A→B→C→D→A costs 8 and ties its reverse for the optimum.', { End: ['B', 'C', 'D'], Path: [6, 10, 5], Tour: [8, 15, 8] }, { Tour: [0, 2] }],
    ],
    quiz: ['With AB = 2, BC = 1, CD = 2 and DA = 3, what does the tour A→B→C→D→A cost?', '8', '5', '3', 'The path costs 2 + 1 + 2 = 5. The return edge adds 3 to complete the tour.'],
  },
  'two-sat': {
    lines: [1, 2, 7, 8],
    steps: [
      ['Write the constraints', 'Choose truth values for x and y that satisfy both clauses. The first requires x or y. The second requires ¬x or y.', { First: ['x', '∨', 'y'], Second: ['¬x', '∨', 'y'] }, { First: [2], Second: [2] }],
      ['Translate each clause', 'For a clause p ∨ q, a false p forces q and a false q forces p. Add two directed implications per clause.', { First: ['¬x→y', '¬y→x'], Second: ['x→y', '¬y→¬x'] }, { First: [0, 1] }],
      ['Check for contradictions', 'Find strongly connected components. Each literal here forms a separate component. A variable sharing a component with its negation would make the formula impossible.', { Group: [1, 2, 3, 4], Literal: ['¬y', 'x', '¬x', 'y'] }, { Literal: [1, 2] }],
      ['Read a satisfying assignment', 'If y were false, both x and ¬x would be forced. Set y true. Choosing x false now makes both original clauses true.', { Variable: ['x', 'y'], Value: ['false', 'true'], Clauses: ['true', 'true'] }, { Value: [1] }],
    ],
    quiz: ['What must be true for both (x ∨ y) and (¬x ∨ y) to hold?', 'y is true', 'x is true', 'x is false', 'If y were false, both x and its negation would have to be true.'],
  },
  'bridges-articulation': {
    lines: [2, 8, 7, 9],
    steps: [
      ['Number the DFS visits', 'Explore the undirected triangle AB, BC, CA and the extra edge CD. Follow A→B→C→D. Each low value begins at its discovery time.', { Vertex: ['A', 'B', 'C', 'D'], Time: [1, 2, 3, 4], Low: [1, 2, 3, 4] }, { Time: [2, 3] }],
      ['Test the leaf edge', 'D cannot reach an ancestor without using CD. Its low value 4 exceeds the discovery time 3 of C, proving that CD is a bridge.', { Vertex: ['A', 'B', 'C', 'D'], Time: [1, 2, 3, 4], Low: [1, 2, 3, 4] }, { Time: [2], Low: [3] }],
      ['Propagate a back edge', 'C sees A through CA and lowers its value to 1. Pass this value up to B. The triangle provides alternate routes around both tree edges.', { Vertex: ['A', 'B', 'C', 'D'], Time: [1, 2, 3, 4], Low: [1, 1, 1, 4] }, { Low: [1, 2] }],
      ['Identify the critical vertex', 'C is a non-root with a child D whose low value is at least the discovery time of C. Removing C isolates D. Root A has only one DFS child, so it is safe.', { Bridge: ['CD'], Critical: ['C'], After: ['AB', 'D'] }, { Critical: [0] }],
    ],
    quiz: ['In the undirected graph with edges AB, BC, CA and CD, which single edge disconnects the graph when removed?', 'CD', 'AB', 'CA', 'CD is the only connection to D. Each triangle edge has an alternate route.'],
  },
}
