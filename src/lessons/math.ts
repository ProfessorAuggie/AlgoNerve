import type { Guides } from './types'

export const math: Guides = {
  // Dynamic programming
  'climbing-stairs': {
    lines: [1, 4, 4, 5],
    steps: [
      ['Start on the ground', 'Take one or two stairs at a time. There is one way to stay at zero and one way to reach stair 1.', { Stair: [0,1,2,3,4], Ways: [1,1,'?','?','?'] }, { Ways: [0,1] }],
      ['Count the last jumps', 'A jump of two from the ground or one from stair 1 reaches stair 2. Add the two counts.', { Ways: [1,1,2,'?','?'] }, { Ways: [2] }],
      ['Reuse both counts', 'Stair 3 has one route through stair 1 and two through stair 2. The last jumps distinguish them.', { Ways: [1,1,2,3,'?'] }, { Ways: [1,2] }],
      ['Reach the landing', 'Add the ways to stairs 2 and 3. All five routes end with exactly one of those last jumps.', { Stair: [0,1,2,3,4], Ways: [1,1,2,3,5] }, { Ways: [4] }],
    ],
    quiz: ['With jumps of 1 or 2, how many routes reach stair 5?', '8', '5', '10', 'The last jump starts at stair 3 or 4, with 3 and 5 routes respectively.'],
  },
  'house-robber': {
    lines: [1, 3, 4, 5],
    steps: [
      ['Choose separated houses', 'Adjacent houses share an alarm. Track the best total available through each house.', { Cash: [2,7,9,3,1], Best: [2,7,'?','?','?'] }, { Cash: [1] }],
      ['Take 9 or skip it', 'Skipping gives 7. Taking 9 lets us keep the first 2 for a total of 11.', { Cash: [2,7,9,3,1], Best: [2,7,11,'?','?'] }, { Cash: [0,2] }],
      ['Skip the fourth', 'Adding 3 to the best through house 2 gives 10. Keep the previous 11 instead.', { Cash: [2,7,9,3,1], Best: [2,7,11,11,'?'] }, { Best: [3] }],
      ['Collect the last 1', 'Add 1 to the best through house 3. Houses 1, 3 and 5 earn 12 without sharing an alarm.', { Cash: [2,7,9,3,1], Best: [2,7,11,11,12] }, { Cash: [0,2,4] }],
    ],
    quiz: ['If adjacent picks are forbidden, what is the best total for [4, 5, 4]?', '8', '5', '9', 'Both end houses can be picked together.'],
  },
  'decode-ways': {
    lines: [2, 7, 5, 7],
    steps: [
      ['Map 1 to A through 26 to Z', 'Decode 226 by counting valid readings of each prefix. Count the empty prefix once to seed the first letter.', { Prefix: ['∅','2','22','226'], Ways: [1,1,'?','?'] }, { Ways: [0,1] }],
      ['Read the second 2', 'A single 2 extends B to BB. Reading 22 as one letter gives V.', { Digits: [2,2], Words: ['BB','V'] }, { Words: [1] }],
      ['Read 6 alone', 'Append F to both readings of 22. This accounts for two readings of 226.', { Digits: [2,2,6], Words: ['BBF','VF'] }, { Digits: [2] }],
      ['Read the pair 26', 'The pair gives Z after the first B. Add this third possibility. A lone 0 would give no reading.', { Digits: [2,2,6], Words: ['BBF','VF','BZ'] }, { Digits: [1,2], Words: [2] }],
    ],
    quiz: ['With codes 1 to 26, how many readings does 10 have?', '1', '0', '2', '10 maps to J. The zero cannot stand alone.'],
  },

  // Greedy choices
  'fractional-knapsack': {
    lines: [1, 4, 5, 4],
    steps: [
      ['Price each unit', 'The bag holds 50 units. Divide each value by its weight to compare equal amounts.', { Weight: [10,20,30], Value: [60,100,120], Rate: [6,5,4] }, { Rate: [0] }],
      ['Take the highest rate', 'All 10 units at 6 fit. This earns 60 and leaves room for 40.', { Taken: [10,0,0], Room: [40], Value: [60] }, { Taken: [0] }],
      ['Fill at the next rate', 'Take all 20 units at 5. The bag now holds 30 units worth 160.', { Taken: [10,20,0], Room: [20], Value: [160] }, { Taken: [1] }],
      ['Split the last item', 'Take 20 of its 30 units. This earns 20 × 4 = 80 more, bringing the total to 240.', { Taken: [10,20,20], Room: [0], Value: [240] }, { Taken: [2] }],
    ],
    quiz: ['An item weighs 12 and is worth 36. What are 5 units worth at the same rate?', '15', '12', '18', 'Each unit earns 36 ÷ 12 = 3, so five earn 15.'],
  },
  'activity-selection': {
    lines: [1, 5, 4, 6],
    steps: [
      ['Sort by finish time', 'One room can host consecutive activities that touch at an endpoint. Order the requests by when the room becomes free.', { Job: ['A','B','C','D'], Start: [1,2,3,5], End: [3,4,5,7] }, { End: [0] }],
      ['Reserve the earliest finish', 'A ends at 3. Choosing it leaves the widest possible time window for the remaining jobs.', { Chosen: ['A'], Free: [3] }, { Free: [0] }],
      ['Skip the overlap', 'B starts at 2 while A is running. C starts exactly at 3, so reserve C.', { Start: ['B=2','C=3'], Chosen: ['A','C'], Free: [5] }, { Start: [1] }],
      ['Reuse the room', 'D starts when C finishes. The schedule fits three requests.', { Chosen: ['A','C','D'], Start: [1,3,5], End: [3,5,7] }, { Chosen: [2] }],
    ],
    quiz: ['A room is free at 4. Which interval should the earliest-finish rule choose next?', '[4, 6)', '[3, 5)', '[5, 8)', 'The first compatible finish is 6. A start at 3 overlaps the previous booking.'],
  },
  'huffman-coding-greedy': {
    lines: [1, 5, 6, 8],
    steps: [
      ['Count the symbols', 'Build a binary tree with one leaf per symbol. Frequent symbols benefit most from short paths.', { Leaf: ['A','B','C','D'], Count: [1,2,4,8] }, { Count: [0,1] }],
      ['Join the lightest leaves', 'A and B become siblings. Their parent has weight 3 and returns to the priority queue.', { Nodes: ['AB','C','D'], Weight: [3,4,8] }, { Weight: [0] }],
      ['Build up to the root', 'Join AB and C to make 7, then join that node with D. Put the lighter child on the left each time.', { Children: ['ABC','D'], Weight: [7,8], Root: [15] }, { Root: [0] }],
      ['Read off the bits', 'Write 0 for left and 1 for right. D needs just one bit. No complete code starts another code.', { Symbol: ['A','B','C','D'], Bits: ['000','001','01','1'] }, { Bits: [3] }],
    ],
    quiz: ['Given symbol weights 2, 3, 4 and 9, which pair does Huffman merge first?', '2 and 3', '4 and 9', '2 and 9', 'The two minimum weights become siblings.'],
  },
  'job-sequencing': {
    lines: [1, 4, 6, 6],
    steps: [
      ['Rank jobs by reward', 'Each job takes one slot and must finish by its deadline. Try the highest profit first.', { Job: ['A','B','C','D'], Profit: [90,70,60,40], Deadline: [2,1,2,3] }, { Profit: [0] }],
      ['Leave early slots open', 'Put A in slot 2, the latest slot it can use. Slot 1 remains available for urgent work.', { Slot: [1,2,3], Job: ['–','A','–'] }, { Job: [1] }],
      ['Meet the tight deadline', 'B gets slot 1. C needs slot 1 or 2, and both already hold more profitable jobs.', { Slot: [1,2,3], Job: ['B','A','–'] }, { Job: [0] }],
      ['Use the last slot', 'D finishes by time 3. Add the three rewards for a profit of 200.', { Job: ['B','A','D'], Profit: [70,90,40] }, { Job: [2] }],
    ],
    quiz: ['Slots 1, 2 and 4 are open. Where should a unit job due by 3 go?', '2', '1', '4', 'Use the latest open slot at or before 3 to leave slot 1 free.'],
  },
  'optimal-merge-patterns': {
    lines: [2, 4, 4, 7],
    steps: [
      ['Measure merge work', 'Merging two files costs their combined lengths. A large intermediate file will cost us again in its next merge.', { Length: [2,3,6,10], Work: [0] }, { Length: [0,1] }],
      ['Merge the shortest files', 'Combine lengths 2 and 3 into a file of length 5. Reinsert it in order.', { Length: [5,6,10], Work: [5] }, { Length: [0] }],
      ['Select the new minimum pair', 'Now 5 and 6 are shortest. The new length is 11 and cumulative work reaches 16.', { Length: [10,11], Work: [5,11] }, { Length: [1] }],
      ['Count every merge', 'Merge the final 21 records. Total work is 5 + 11 + 21 = 37.', { Length: [21], Work: [5,11,21], Total: [37] }, { Total: [0] }],
    ],
    quiz: ['What is the minimum merge cost for lengths 2, 4 and 8 when cost is combined length?', '20', '14', '26', 'First pay 6 for 2 + 4, then 14 for 6 + 8.'],
  },

  // Divide and conquer
  'strassen-matrix': {
    lines: [3, 6, 8, 9, 10],
    steps: [
      ['Label the entries', 'Read each matrix in row order. Call the left entries a, b, c, d and the right entries e, f, g, h. The usual product uses eight multiplications.', { Left: [1,2,3,4], Right: [5,6,7,8] }, { Left: [0,3], Right: [0,3] }],
      ['Share four products', 'Compute (a+d)(e+h), (c+d)e, a(f−h) and d(g−e). Each formula also works on square blocks.', { Product: [1,2,3,4], Value: [65,35,-2,8] }, { Value: [0] }],
      ['Finish with three more', 'Compute (a+b)h, (c−a)(e+f) and (b−d)(g+h). Extra additions save one recursive multiplication.', { Product: [5,6,7], Value: [24,22,-30] }, { Value: [2] }],
      ['Rebuild the top row', 'Combine products 1 + 4 − 5 + 7 for 65 + 8 − 24 − 30 = 19. Products 3 + 5 give 22.', { Top: [19,22], Bottom: ['?','?'] }, { Top: [0,1] }],
      ['Rebuild the bottom row', 'Products 2 + 4 give 43. Products 1 − 2 + 3 + 6 give 65 − 35 − 2 + 22 = 50.', { Top: [19,22], Bottom: [43,50] }, { Bottom: [0,1] }],
    ],
    quiz: ['How many half-size products does one Strassen split need?', '7', '8', '4', 'Adding and subtracting blocks lets the four output blocks share seven products.'],
  },
  'median-of-medians': {
    lines: [4, 5, 6, 2],
    steps: [
      ['Sort small groups', 'Find the fourth smallest of 15 values. Sort groups of five independently and collect their middle entries.', { A: [1,4,8,11,13], B: [2,3,5,6,14], C: [7,9,10,12,15] }, { A: [2], B: [2], C: [2] }],
      ['Select a pivot', 'The three medians in order are 5, 8 and 10. Their median 8 is a pivot with many values on each side.', { Medians: [5,8,10] }, { Medians: [1] }],
      ['Partition around 8', 'Seven values are smaller than 8. The fourth smallest must be among those seven. Drop the pivot and everything larger.', { Lower: [1,4,2,3,5,6,7], Pivot: [8], Upper: [11,13,14,9,10,12,15] }, { Lower: [0,1,2,3,4,5,6] }],
      ['Finish the small selection', 'Sort the remaining small group directly. Count four places from the left to find 4.', { Lower: [1,2,3,4,5,6,7] }, { Lower: [3] }],
    ],
    quiz: ['For distinct keys, six are below the pivot. To find the ninth smallest, what rank do we need on the right?', '2nd', '3rd', '9th', 'Six smaller keys plus the pivot occupy seven ranks. Subtract 7 from 9.'],
  },
  'closest-pair': {
    lines: [3, 5, 7, 9],
    steps: [
      ['Split by x coordinate', 'Split at x = 2.5. Points A and B are on the left, C and D on the right.', { Point: ['A','B','C','D'], x: [0,2,3,6], y: [0,2,2,2] }, { Point: [1,2] }],
      ['Compare within each half', 'The distance AB is √8, while CD is 3. Only a cross-boundary pair closer than √8 could improve the result.', { Pair: ['AB','CD'], Distance: ['√8',3] }, { Distance: [0] }],
      ['Inspect a narrow strip', 'Keep points within √8 of the dividing line. In y order, only nearby neighbors need comparison. D is already too far away.', { Point: ['A','B','C'], y: [0,2,2] }, { Point: [1,2] }],
      ['Find the crossing pair', 'B and C share y = 2 and differ by 1 in x. Every other pair is farther apart.', { Point: ['B','C'], x: [2,3], Gap: [1] }, { Gap: [0] }],
    ],
    quiz: ['Each half has minimum distance 3. Which point can be excluded from the crossing strip?', '4 units from the split', '1 unit from the split', '2 units from the split', 'Any point across the split is already more than 3 units away from that point horizontally.'],
  },

  // Strings
  kmp: {
    lines: [6, 3, 3, 10],
    steps: [
      ['Measure reusable prefixes', 'Match ABAC in ABABAC. The prefix table records the longest proper prefix that also ends each partial pattern. ABA ends in A.', { Pattern: [...'ABAC'], Border: [0,0,1,0] }, { Pattern: [0,2], Border: [2] }],
      ['Stop at a mismatch', 'The first three letters match. At text index 3 we see B where we expected C.', { Text: [...'ABABAC'], Pattern: [...'ABAC'] }, { Text: [3], Pattern: [3] }],
      ['Keep the matched A', 'Look up the border of ABA. Its final A starts another possible match. Retry the same B against pattern index 1.', { Text: [...'ABABAC'], Pattern: ['·','·',...'ABAC'] }, { Text: [3], Pattern: [3] }],
      ['Finish without rewinding', 'The remaining BAC matches. Subtract the four pattern letters from the six consumed letters to get start index 2.', { Text: [...'ABABAC'], Index: [0,1,2,3,4,5] }, { Text: [2,3,4,5] }],
    ],
    quiz: ['After matching ABAB, what length can KMP keep on a mismatch?', '2', '3', '0', 'AB is the longest proper prefix of ABAB that is also a suffix.'],
  },
  'z-algorithm': {
    lines: [1, 6, 8, 5],
    steps: [
      ['Put the pattern first', 'Search for AA in AAA. Separate them with a symbol absent from both. Z counts how many letters match the prefix starting at each position.', { Input: [...'AA#AAA'], Z: [0,'?','?','?','?','?'] }, { Input: [2] }],
      ['Compare with the prefix', 'Index 1 matches one A before the separator. Index 2 starts with the separator and matches nothing.', { Input: [...'AA#AAA'], Z: [0,1,0,'?','?','?'] }, { Z: [1,2] }],
      ['Keep a matching window', 'At index 3 both letters match. Record the window from 3 through 4 and report the first occurrence at text index 0.', { Input: [...'AA#AAA'], Z: [0,1,0,2,'?','?'] }, { Input: [3,4] }],
      ['Reuse the overlap', 'Index 4 inherits one match from Z[1]. Extend by one more A to find a second occurrence. Only one A remains at index 5.', { Input: [...'AA#AAA'], Z: [0,1,0,2,2,1] }, { Z: [3,4] }],
    ],
    quiz: ['In CAT#SCAT, Z[5] equals 3. Where does CAT begin in SCAT, counting from zero?', '1', '5', '2', 'Subtract the pattern and separator length of 4 from 5.'],
  },
  manachers: {
    lines: [1, 8, 6, 6],
    steps: [
      ['Give every palindrome a center', 'Insert separators around the letters of AAA. A palindrome of even length can now be centered on a separator.', { Input: [...'#A#A#A#'], Index: [0,1,2,3,4,5,6] }, { Input: [2] }],
      ['Expand the early centers', 'The first A has radius 1. The next separator reaches two places in either direction, setting the right boundary to 4.', { Input: [...'#A#A#A#'], Radius: [0,1,2,'?','?','?','?'] }, { Input: [0,4] }],
      ['Copy and extend', 'At index 3, mirror index 1 guarantees radius 1. Matching the outer A pair and then the separators grows the radius to 3.', { Input: [...'#A#A#A#'], Radius: [0,1,2,3,'?','?','?'] }, { Input: [3], Radius: [3] }],
      ['Stay inside the boundary', 'Index 4 mirrors index 2. Its known radius of 2 reaches the right edge. The largest radius is 3, giving all three original letters.', { Input: [...'#A#A#A#'], Radius: [0,1,2,3,2,1,0] }, { Radius: [2,4] }],
    ],
    quiz: ['A center is two places inside the right boundary and its mirror has radius 5. How much can be copied before checking more characters?', '2', '5', '3', 'Symmetry only proves matches up to the known boundary.'],
  },
  'boyer-moore': {
    lines: [1, 6, 10, 8],
    steps: [
      ['Look up the last occurrence', 'Find ABC in XXABC. Record the last index of each pattern letter. A missing letter gets −1.', { Letter: ['A','B','C','X'], Last: [0,1,2,-1] }, { Last: [0] }],
      ['Compare from the right', 'The rightmost pattern C meets text A. No suffix has matched yet, so the bad character determines this shift.', { Text: [...'XXABC'], Pattern: [...'ABC'] }, { Text: [2], Pattern: [2] }],
      ['Align matching letters', 'A occurs at pattern index 0. Shift by 2 − 0 = 2 to align that A with the text A.', { Text: [...'XXABC'], Pattern: ['·','·',...'ABC'] }, { Text: [2], Pattern: [2] }],
      ['Check the new window', 'Compare C, then B, then A. All agree, so the match starts at index 2.', { Text: [...'XXABC'], Order: ['·','·',3,2,1] }, { Text: [2,3,4] }],
    ],
    quiz: ['ABC meets X at the rightmost position on the first comparison. How far can it shift?', '3', '2', '1', 'X is absent from ABC. Move the pattern entirely past it using 2 − (−1) = 3.'],
  },
  'aho-corasick': {
    lines: [1, 3, 10, 8],
    steps: [
      ['Share word prefixes', 'Find HE, SHE and HERS in SHERS. In the trie, HE is both a word and the first two letters of HERS.', { Path: ['H','HE','HER','HERS'], Other: ['S','SH','SHE'] }, { Path: [1,3], Other: [2] }],
      ['Connect suffixes', 'Failure links point to the longest shorter suffix present as a trie prefix. SHE links to HE and inherits its word output.', { State: ['SH','SHE'], Fallback: ['H','HE'] }, { Fallback: [1] }],
      ['Emit two matches', 'After S, H and E the state is SHE. Report both SHE and HE, which end at the same letter.', { Text: [...'SHERS'], Matches: ['SHE','HE'] }, { Text: [2] }],
      ['Continue through a link', 'SHE has no R edge. Fall back to HE and take R, then S. This reports HERS without rereading any text.', { Text: [...'SHERS'], State: ['HE','HER','HERS'] }, { Text: [1,2,3,4] }],
    ],
    quiz: ['With keywords IT and SIT, which matches end at the T in SIT?', 'SIT and IT', 'SIT only', 'IT only', 'The output of the suffix state IT is included at SIT.'],
  },
  'lcp-array': {
    lines: [1, 3, 11, 10],
    steps: [
      ['Order the suffixes', 'Kasai starts with a suffix array. For BANANA, the sorted suffixes begin at the positions below. Compare each suffix to its sorted predecessor.', { Suffix: ['A','ANA','ANANA','BANANA','NA','NANA'], Start: [5,3,1,0,4,2] }, { Start: [3] }],
      ['Visit starts in text order', 'At start 0, BANANA shares no prefix with ANANA. At start 1, ANANA shares ANA with ANA, giving length 3 at rank 2.', { Start: [5,3,1,0,4,2], LCP: [0,'?',3,0,'?','?'] }, { LCP: [2] }],
      ['Drop one leading letter', 'Advancing to start 2 leaves at least two shared letters. NANA and NA share exactly NA. Record 2 at rank 5.', { Start: [5,3,1,0,4,2], LCP: [0,'?',3,0,'?',2] }, { LCP: [5] }],
      ['Finish the remaining starts', 'ANA shares A with A. NA shares nothing with BANANA. The first suffix in sorted order has no predecessor, so its entry is 0.', { Start: [5,3,1,0,4,2], LCP: [0,1,3,0,0,2] }, { LCP: [1,4] }],
    ],
    quiz: ['If the previous shared prefix had length 4, how many letters can Kasai initially skip at the next text position?', '3', '4', '0', 'Advancing the start removes one letter from both matching prefixes.'],
  },

  // Bit operations
  'single-number': {
    lines: [1, 3, 3, 3],
    steps: [
      ['Start from zero', 'Exactly one number appears once. XOR records a 1 where the two input bits differ.', { Input: [4,1,4], XOR: ['000'] }, { Input: [0] }],
      ['Fold in 4', 'Zero leaves every bit of 4 unchanged.', { Input: [4,1,4], XOR: ['100'] }, { Input: [0] }],
      ['Toggle the low bit', 'XOR with 1 changes 100 to 101. Each bit tracks whether an odd number of ones has appeared there.', { Input: [4,1,4], XOR: ['101'] }, { Input: [1] }],
      ['Cancel the pair', 'The second 4 toggles the high bit back off. Only 001 remains, so the answer is 1.', { Input: [4,1,4], XOR: ['001'] }, { Input: [2], XOR: [0] }],
    ],
    quiz: ['What is 6 XOR 9 XOR 6?', '9', '6', '0', 'Reorder the terms and cancel the two copies of 6.'],
  },
  'hamming-weight': {
    lines: [2, 3, 3, 5],
    steps: [
      ['Find the lowest set bit', 'Count the ones in 1101. Subtracting one flips its lowest 1 and any zeros to the right.', { Bits: [1,1,0,1], Minus: [1,1,0,0], Count: [0] }, { Bits: [3] }],
      ['Clear it with AND', 'AND keeps only the ones common to both words. The first update leaves 1100.', { Bits: [1,1,0,0], Count: [1] }, { Bits: [3] }],
      ['Skip the zeros', '1100 minus one is 1011. Their AND is 1000, so the second update clears the bit worth 4.', { Bits: [1,0,0,0], Count: [2] }, { Bits: [1] }],
      ['Stop at zero', '1000 AND 0111 leaves zero. Three updates removed three set bits.', { Bits: [0,0,0,0], Count: [3] }, { Count: [0] }],
    ],
    quiz: ['What does 1010 AND 1001 leave in binary?', '1000', '0010', '1011', 'Only the leading bit is set in both words.'],
  },
  'counting-bits': {
    lines: [1, 3, 4, 5],
    steps: [
      ['Seed the table', 'Count ones for every integer through 6. Zero has no set bits.', { Value: [0,1,2,3,4,5,6], Count: [0,'?','?','?','?','?','?'] }, { Count: [0] }],
      ['Reuse the upper bits', 'Shift right once to find an earlier answer. Add the low bit. Both 1 and 10 in binary contain one set bit.', { Value: [0,1,2,3,4,5,6], Count: [0,1,1,'?','?','?','?'] }, { Count: [1,2] }],
      ['Separate odd and even', '3 ends in 1 and inherits one set bit from 1. The even number 4 inherits the count of 2 unchanged.', { Value: [0,1,2,3,4,5,6], Count: [0,1,1,2,1,'?','?'] }, { Count: [3,4] }],
      ['Complete the range', '5 adds one to the count of 2. The binary form of 6 is 110, so it keeps the count of 11.', { Value: [0,1,2,3,4,5,6], Count: [0,1,1,2,1,2,2] }, { Count: [5,6] }],
    ],
    quiz: ['If 5 contains two ones, how many does 11 contain?', '3', '2', '1', '11 is twice 5 plus 1, which appends a 1 in binary.'],
  },
  'reverse-bits': {
    lines: [1, 5, 6, 7, 8],
    steps: [
      ['Keep all 32 bits', 'Reverse the unsigned word 13. Each tile shows one byte in hexadecimal. The low byte 0D is 00001101 in binary.', { Bytes: ['00','00','00','0D'] }, { Bytes: [3] }],
      ['Swap adjacent bits', 'Use alternating masks to move even and odd positions in opposite directions. The low byte becomes 00001110.', { Bytes: ['00','00','00','0E'] }, { Bytes: [3] }],
      ['Swap pairs of bits', 'Exchange adjacent two-bit groups within every four bits. The low byte becomes 00001011.', { Bytes: ['00','00','00','0B'] }, { Bytes: [3] }],
      ['Reverse each byte', 'Exchange four-bit halves inside each byte. The low byte now reads 10110000.', { Bytes: ['00','00','00','B0'] }, { Bytes: [3] }],
      ['Swap bytes and halves', 'Swap adjacent bytes, then exchange the two 16-bit halves. The result is 0xB0000000.', { Bytes: ['00','00','B0','00'], Result: ['B0','00','00','00'] }, { Result: [0] }],
    ],
    quiz: ['What is the 32-bit reversal of 0x00000001?', '0x80000000', '0x00000010', '0x10000000', 'The least significant bit becomes the most significant bit at position 31.'],
  },
  'power-of-two': {
    lines: [1, 2, 3, 4],
    steps: [
      ['Require a positive number', 'Check 8. A positive power of two has exactly one set bit. Reject zero and negatives first.', { Value: [8], Bits: [1,0,0,0] }, { Bits: [0] }],
      ['Subtract one', 'Borrow from the only 1. All lower positions turn on and its former position turns off.', { Eight: [1,0,0,0], Seven: [0,1,1,1] }, { Seven: [1,2,3] }],
      ['Look for surviving bits', 'AND 8 with 7. They share no ones, so the result is zero and 8 passes.', { AND: [0,0,0,0], Power: ['2³'] }, { Power: [0] }],
      ['Test a near miss', '12 has two set bits. AND with 11 clears the lower one but leaves 8, so 12 fails.', { Twelve: [1,1,0,0], Eleven: [1,0,1,1], AND: [1,0,0,0] }, { AND: [0] }],
    ],
    quiz: ['Why check that n is positive before testing n AND (n−1)?', 'Zero also gives zero', 'One has no set bits', 'Two gives one', 'Zero AND any number is zero, but no integer power of two is zero.'],
  },
  'bitwise-and-range': {
    lines: [2, 3, 2, 6],
    steps: [
      ['Compare both ends', 'Compute the AND from 12 through 15. A bit survives only if every number in this interval has it set.', { Low: [1,1,0,0], High: [1,1,1,1] }, { Low: [2,3], High: [2,3] }],
      ['Discard the lowest bit', 'Shift both ends right. The shortened values are 6 and 7, which still differ.', { Low: [1,1,0], High: [1,1,1], Shifts: [1] }, { High: [2] }],
      ['Stop at a shared prefix', 'Shift once more. Both values now read 11 in binary. Every integer in the interval starts with those bits.', { Low: [1,1], High: [1,1], Shifts: [2] }, { Low: [0,1] }],
      ['Restore the positions', 'Shift the prefix left twice. Each discarded position is zero somewhere in the interval. The result is 1100, or 12.', { Result: [1,1,0,0] }, { Result: [2,3] }],
    ],
    quiz: ['What is the AND of all integers from 5 through 7?', '4', '5', '7', '101, 110 and 111 share only their highest set bit.'],
  },

  // Number theory
  'euclidean-gcd': {
    lines: [3, 4, 3, 2],
    steps: [
      ['Find the first remainder', 'Find the greatest common divisor of 84 and 30. Two groups of 30 leave 24. Any common divisor must also divide that remainder.', { Pair: [84,30], Remainder: [24] }, { Remainder: [0] }],
      ['Replace the larger term', 'Use 30 and 24 as the next pair. Taking one group of 24 out of 30 leaves 6.', { Pair: [30,24], Remainder: [6] }, { Remainder: [0] }],
      ['Check for an exact division', '24 divides into four groups of 6. A remainder of zero ends the search.', { Pair: [24,6], Remainder: [0] }, { Pair: [1] }],
      ['Keep the last divisor', 'The final nonzero divisor is 6. It divides 84 into 14 equal parts and 30 into 5.', { GCD: [6], Quotients: [14,5] }, { GCD: [0] }],
    ],
    quiz: ['Which pair follows (35, 12) in Euclid’s algorithm?', '(12, 11)', '(12, 2)', '(35, 11)', '35 = 2 × 12 + 11. Keep the divisor and remainder.'],
  },
  'extended-gcd': {
    lines: [3, 2, 5, 5],
    steps: [
      ['Keep the division history', 'Find integers x and y such that 26x + 10y equals the greatest common divisor. Divide 26 by 10 and record the remainder.', { Dividend: [26], Divisor: [10], Remainder: [6] }, { Remainder: [0] }],
      ['Reach the last nonzero remainder', '10 leaves 4 after removing 6. Then 6 leaves 2 after removing 4. Since 2 divides 4 exactly, the gcd is 2.', { Dividend: [26,10,6,4], Divisor: [10,6,4,2], Remainder: [6,4,2,0] }, { Remainder: [2] }],
      ['Substitute backward', 'Start with 2 = 6 − 4. Replace 4 by 10 − 6 to obtain 2 = 2 × 6 − 10.', { Term: [6,10], Factor: [2,-1] }, { Factor: [0] }],
      ['Recover both coefficients', 'Replace 6 by 26 − 2 × 10. Collect terms to get 2 × 26 − 5 × 10 = 2. Thus x = 2 and y = −5.', { Term: [26,10], Factor: [2,-5], Product: [52,-50] }, { Factor: [0,1] }],
    ],
    quiz: ['Which coefficients (x, y) give 7x + 3y = 1?', '(1, −2)', '(2, −1)', '(−1, 2)', '7 × 1 + 3 × (−2) = 7 − 6 = 1.'],
  },
  'sieve-eratosthenes': {
    lines: [1, 5, 3, 6],
    steps: [
      ['Start at 2', 'Find the primes through 15. The number 1 has just one positive divisor, so leave it out.', { Low: [2,3,4,5,6,7,8], High: [9,10,11,12,13,14,15] }, { Low: [0] }],
      ['Strike out even composites', 'Keep 2 and cross off multiples starting at 2². All remaining candidates above 2 are odd.', { Low: [2,3,'×',5,'×',7,'×'], High: [9,'×',11,'×',13,'×',15] }, { Low: [2,4,6], High: [1,3,5] }],
      ['Use the next surviving prime', 'Keep 3. Start crossing off multiples at 9 because the smaller multiple 6 is already gone. Remove 9, 12 and 15.', { Low: [2,3,'×',5,'×',7,'×'], High: ['×','×',11,'×',13,'×','×'] }, { Low: [1], High: [0,3,6] }],
      ['Read the survivors', 'The next prime is 5 and its square exceeds 15. Every composite in range already had a smaller prime factor.', { Primes: [2,3,5,7,11,13] }, { Primes: [2] }],
    ],
    quiz: ['When sieving through 50, where should the pass for 5 start crossing off multiples?', '25', '10', '5', 'Multiples below 5² other than 5 itself have already been eliminated by smaller primes.'],
  },
  'prime-factorization': {
    lines: [1, 5, 6, 7],
    steps: [
      ['Try the smallest prime', 'Factor 84 by trial division. It is even, so record 2 and keep the quotient 42.', { Factors: [2], Left: [42] }, { Factors: [0] }],
      ['Divide until it fails', '42 still divides by 2. The new quotient 21 is odd, so move to the next candidate.', { Factors: [2,2], Left: [21] }, { Factors: [1] }],
      ['Try the odd divisor 3', '21 divides evenly by 3. Record it once, leaving 7.', { Factors: [2,2,3], Left: [7] }, { Factors: [2] }],
      ['Keep the prime remainder', 'The remaining 7 is smaller than 3². A composite remainder would have had a smaller divisor. Record 7 to finish.', { Factors: [2,2,3,7], Product: [84] }, { Factors: [3] }],
    ],
    quiz: ['What are the prime factors of 45 with repetition?', '3 × 3 × 5', '3 × 15', '5 × 9', '45 divides by 3 twice, leaving the prime 5. Both 15 and 9 are composite.'],
  },
  'modular-exponentiation': {
    lines: [3, 5, 4, 5],
    steps: [
      ['Read the exponent in binary', 'Compute 3⁵ modulo 7. The binary exponent 101 selects powers 1 and 4. Start with a product of 1.', { Base: [3], Exponent: [1,0,1], Product: [1] }, { Exponent: [2] }],
      ['Use the lowest bit', 'The low bit is 1. Multiply by 3, then square the base modulo 7 to get 2. Shift the exponent right.', { Base: [2], Exponent: [1,0], Product: [3] }, { Product: [0] }],
      ['Skip the zero bit', 'The next bit is 0. Leave the product alone and square 2 to obtain 4, the residue of 3⁴.', { Base: [4], Exponent: [1], Product: [3] }, { Base: [0] }],
      ['Use the last power', 'Multiply 3 by 4 to get 12. Reducing modulo 7 leaves 5. No exponent bits remain.', { Factors: [3,4], Exponent: [0], Product: [5] }, { Product: [0] }],
    ],
    quiz: ['Which powers of a base are multiplied for exponent 10, written 1010 in binary?', '8 and 2', '8 and 1', '4 and 2', 'The set bits represent 8 + 2 = 10.'],
  },
  'euler-totient': {
    lines: [1, 5, 8, 9],
    steps: [
      ['Count possible coprimes', 'Compute φ(12), the count from 1 through 12 that share no prime factor with 12. Factor 12 first.', { Factors: [2,2,3], Count: [12] }, { Factors: [0,2] }],
      ['Remove multiples of 2', 'Exactly half the candidates are even. Subtract 12 ÷ 2 once, even though 2 occurs twice in the factorization.', { Left: [1,3,5,7,9,11], Count: [6] }, { Count: [0] }],
      ['Remove multiples of 3', 'One third of the six remaining candidates are divisible by 3. Subtract 6 ÷ 3 to exclude 3 and 9.', { Left: [1,3,5,7,9,11], Count: [4] }, { Left: [1,4] }],
      ['Check the survivors', 'The distinct prime factors are exhausted. Each of 1, 5, 7 and 11 has gcd 1 with 12, so φ(12) = 4.', { Coprimes: [1,5,7,11], Count: [4] }, { Count: [0] }],
    ],
    quiz: ['What is φ(8), the count of positive integers through 8 coprime to 8?', '4', '3', '7', 'The only prime factor is 2. The four odd numbers remain.'],
  },

  // Matrices
  'matrix-rotation': {
    lines: [2, 3, 5, 5],
    steps: [
      ['Locate the diagonal', 'Rotate this square 90° clockwise. First transpose it in place by swapping each pair across the main diagonal.', { Top: [1,2,3], Middle: [4,5,6], Bottom: [7,8,9] }, { Top: [0], Middle: [1], Bottom: [2] }],
      ['Exchange the off-diagonal pairs', 'Swap 2 with 4, 3 with 7 and 6 with 8. The first column now runs across the top.', { Top: [1,4,7], Middle: [2,5,8], Bottom: [3,6,9] }, { Top: [0,1,2] }],
      ['Reverse the first row', 'Swap its ends to put the old bottom-left corner 7 in the top-left position.', { Top: [7,4,1], Middle: [2,5,8], Bottom: [3,6,9] }, { Top: [0,2] }],
      ['Reverse every remaining row', 'Exchange 2 with 8 and 3 with 9. The first row of the input now runs down the right edge.', { Top: [7,4,1], Middle: [8,5,2], Bottom: [9,6,3] }, { Top: [2], Middle: [2], Bottom: [2] }],
    ],
    quiz: ['Where does the top-right corner move after a 90° clockwise turn?', 'Bottom right', 'Bottom left', 'Top left', 'Transposing moves it to bottom left. Reversing that row then places it at bottom right.'],
  },
  'spiral-traversal': {
    lines: [3, 5, 7, 9, 3],
    steps: [
      ['Read the top edge', 'Start at the upper left. Visit 1, 2 and 3, then move the top boundary down so the corner cannot be repeated.', { Top: [1,2,3], Middle: [4,5,6], Bottom: [7,8,9] }, { Top: [0,1,2] }],
      ['Move down the right', 'Visit 6 and 9. Shrink the right boundary to the middle column.', { Top: ['·','·','·'], Middle: [4,5,6], Bottom: [7,8,9] }, { Middle: [2], Bottom: [2] }],
      ['Return along the bottom', 'The bottom row still exists. Read 8 and 7 from right to left and move the bottom boundary up.', { Top: ['·','·','·'], Middle: [4,5,'·'], Bottom: [7,8,'·'] }, { Bottom: [0,1] }],
      ['Climb the left edge', 'Only 4 remains on the left. Visit it and move the left boundary in.', { Top: ['·','·','·'], Middle: [4,5,'·'], Bottom: ['·','·','·'] }, { Middle: [0] }],
      ['Finish the inner ring', 'Visit 5 once. The boundaries now cross, so stop without making another pass.', { Outer: [1,2,3,6,9,8,7,4], Inner: [5] }, { Inner: [0] }],
    ],
    quiz: ['With one row [2, 4, 6] left in a clockwise spiral, what should be emitted?', '2, 4, 6', '2, 4, 6, 4, 2', '2, 6', 'The top pass consumes the only row. A bottom pass would revisit it.'],
  },
  'matrix-transpose': {
    lines: [1, 4, 4, 4],
    steps: [
      ['Swap the dimensions', 'Transpose two rows and three columns into three rows and two columns. The entry at row i, column j moves to row j, column i.', { Row1: [1,2,3], Row2: [4,5,6] }, { Row1: [0], Row2: [0] }],
      ['Copy column one', 'Read 1 above 4. Write them left to right across the first output row.', { Row1: [1,4], Row2: ['·','·'], Row3: ['·','·'] }, { Row1: [0,1] }],
      ['Copy column two', 'Place 2 and 5 in the second output row. The diagonal entry 5 keeps its indices.', { Row1: [1,4], Row2: [2,5], Row3: ['·','·'] }, { Row2: [0,1] }],
      ['Copy the last column', 'Place 3 and 6 in the third output row. The first input row can now be read down the left column.', { Row1: [1,4], Row2: [2,5], Row3: [3,6] }, { Row1: [0], Row2: [0], Row3: [0] }],
    ],
    quiz: ['A 3 × 5 matrix is transposed. Where does the entry at (2, 4) go?', '(4, 2)', '(2, 4)', '(3, 1)', 'The row and column indices exchange places.'],
  },
  'set-matrix-zeroes': {
    lines: [1, 5, 8, 9],
    steps: [
      ['Remember the borders', 'Every original zero clears its row and column. Record whether the first row or column originally contains a zero. Both flags are false here.', { Top: [1,2,3], Middle: [4,0,6], Bottom: [7,8,9] }, { Middle: [1] }],
      ['Use the edges as markers', 'The center is zero. Mark its row at the left edge and its column at the top edge.', { Top: [1,0,3], Middle: [0,0,6], Bottom: [7,8,9] }, { Top: [1], Middle: [0] }],
      ['Clear the interior', 'Read those markers to clear 6 and 8. Newly cleared cells cannot create additional markers.', { Top: [1,0,3], Middle: [0,0,0], Bottom: [7,0,9] }, { Middle: [2], Bottom: [1] }],
      ['Check the saved flags', 'Neither border originally contained a zero, so both keep their unmarked entries. The four corners survive.', { Top: [1,0,3], Middle: [0,0,0], Bottom: [7,0,9] }, { Top: [0,2], Bottom: [0,2] }],
    ],
    quiz: ['In a 3 × 3 matrix with only the center initially zero, how many final zeros are there?', '5', '6', '9', 'The cleared row and column share their center, giving 3 + 3 − 1 = 5.'],
  },
  'flood-fill': {
    lines: [3, 10, 7, 8],
    steps: [
      ['Choose a seed', 'Repaint the component of 1s starting at the upper left with 2. Only vertical and horizontal moves are allowed.', { Top: [1,1,0], Middle: [1,0,1], Bottom: [1,1,0] }, { Top: [0] }],
      ['Enqueue matching neighbors', 'Repaint the seed and mark its right and lower neighbors as they enter the queue. This keeps each cell from entering twice.', { Top: [2,2,0], Middle: [2,0,1], Bottom: [1,1,0] }, { Top: [1], Middle: [0] }],
      ['Follow the left branch', 'The upper branch meets zeros. From the middle-left cell, move down to another 1 and repaint it.', { Top: [2,2,0], Middle: [2,0,1], Bottom: [2,1,0] }, { Bottom: [0] }],
      ['Respect the boundary', 'Fill the bottom-middle cell. The queue empties. The 1 on the right touches the filled area only diagonally and keeps its color.', { Top: [2,2,0], Middle: [2,0,1], Bottom: [2,2,0] }, { Middle: [2] }],
    ],
    quiz: ['In a four-direction flood fill, do two equal pixels touching only at a corner connect directly?', 'No', 'Yes', 'Only along the main diagonal', 'A step must cross a shared edge.'],
  },

  // Computational geometry
  'graham-scan': {
    lines: [1, 7, 6, 5],
    steps: [
      ['Choose the lowest anchor', 'A and B tie for the lowest y. Choose the leftmost A, then sort the others by increasing polar angle from A.', { Point: ['A','B','C','D','E'], x: [0,4,2,4,0], y: [0,0,1,4,4] }, { Point: [0] }],
      ['Accept a left turn', 'Push A and B. The cross product for A → B → C is 4, so C extends the counterclockwise chain.', { Stack: ['A','B','C'], Turn: ['+4'] }, { Stack: [2] }],
      ['Reject an inward bend', 'B → C → D gives (−2 × 4) − (1 × 0) = −8. This right turn means C lies inside the new boundary. Pop it.', { Stack: ['A','B'], Removed: ['C'], Next: ['D'] }, { Removed: [0] }],
      ['Test the exposed edge', 'A → B → D turns left. Push D, then E after another left turn. Closing at A gives a square around C.', { Hull: ['A','B','D','E','A'], x: [0,4,4,0,0], y: [0,0,4,4,0] }, { Hull: [2,3] }],
    ],
    quiz: ['In a counterclockwise Graham scan, the newest triple turns right. What happens next?', 'Pop the middle point and retry', 'Accept all three', 'Discard the anchor', 'The middle point bends inward. Test the candidate again against the exposed edge.'],
  },
  'jarvis-march': {
    lines: [1, 7, 10, 11],
    steps: [
      ['Start at the leftmost point', 'A must lie on the hull. From each hull vertex, scan every other point for an edge with all points on its left or on the line.', { Point: ['A','B','C','D','E'], x: [0,2,4,2,2], y: [1,0,1,3,1] }, { Point: [0] }],
      ['Wrap the lower side', 'A → E would leave B below the line. Choose A → B instead. Every other point is now on the left.', { Edge: ['A','B'], x: [0,2], y: [1,0] }, { Edge: [1] }],
      ['Repeat at each corner', 'Scanning from B selects C. Scanning again from C selects D. E stays strictly inside every accepted edge.', { Hull: ['A','B','C','D'], x: [0,2,4,2], y: [1,0,1,3] }, { Hull: [2,3] }],
      ['Return to the start', 'D → A passes the same test. Reaching the starting vertex closes the hull after four edge searches.', { Hull: ['A','B','C','D','A'], Inside: ['E'] }, { Hull: [0,4] }],
    ],
    quiz: ['Two candidate hull points are on the same ray. Which should gift wrapping choose to keep only corners?', 'The farther point', 'The nearer point', 'Neither point', 'The nearer one lies along the straight edge to the farther one.'],
  },
  'line-intersection': {
    lines: [1, 2, 3, 4],
    steps: [
      ['Draw two segments', 'Test AB and CD. The sign of a cross product tells us which side of a directed line a point occupies.', { Point: ['A','B','C','D'], x: [0,4,0,4], y: [0,4,4,0] }, { Point: [0,1] }],
      ['Test C and D against AB', 'The orientations are +16 and −16. CD crosses the infinite line through AB, but that crossing could still be outside AB.', { Point: ['C','D'], Side: [16,-16] }, { Side: [0,1] }],
      ['Test A and B against CD', 'Reverse the roles. A and B also lie on opposite sides, so the crossing must be within both segments.', { Point: ['A','B'], Side: [-16,16] }, { Side: [0,1] }],
      ['Confirm the crossing', 'Both sign pairs differ. These diagonals meet at (2, 2). A zero orientation would instead require checking the segment bounds.', { AB: [16,-16], CD: [-16,16], Result: ['Cross'] }, { Result: [0] }],
    ],
    quiz: ['A point has zero orientation with a segment. What still needs checking for membership?', 'Its coordinate bounds', 'The slope sign', 'The segment color', 'The point lies on the supporting line but may be beyond either endpoint.'],
  },
  'point-in-polygon': {
    lines: [1, 4, 7, 8],
    steps: [
      ['Cast a ray to the right', 'Test Q = (1, 2) against rectangle ABCD. Trace a horizontal ray from Q toward increasing x.', { Point: ['A','B','C','D','Q'], x: [0,5,5,0,1], y: [0,0,4,4,2] }, { Point: [4] }],
      ['Filter by height', 'Only BC and DA straddle height 2. Use one inclusive and one exclusive endpoint to avoid double-counting a shared vertex.', { Edge: ['AB','BC','CD','DA'], Straddles: ['No','Yes','No','Yes'] }, { Edge: [1,3] }],
      ['Count forward crossings', 'BC crosses at x = 5, to the right of Q. DA crosses at x = 0 behind Q, so ignore it.', { Edge: ['BC','DA'], x: [5,0], Count: [1] }, { x: [0] }],
      ['Read the parity', 'Each crossing switches between inside and outside. The ray ends outside, so one crossing means it started inside.', { Crossings: [1], Parity: ['Odd'], Q: ['Inside'] }, { Q: [0] }],
    ],
    quiz: ['A ray from a point off the boundary crosses three polygon edges cleanly. Where is the point?', 'Inside', 'Outside', 'On an edge', 'The odd crossing count places the point inside under the even–odd rule.'],
  },
  'shoelace-formula': {
    lines: [3, 4, 5, 6],
    steps: [
      ['Close the vertex list', 'Find the area of triangle (1,1), (5,1), (2,4). Repeat the first vertex so the last edge is included.', { x: [1,5,2,1], y: [1,1,4,1] }, { x: [3], y: [3] }],
      ['Multiply forward', 'Multiply each x by the next y. The products 1, 20 and 2 add to 23.', { x: [1,5,2], NextY: [1,4,1], Product: [1,20,2] }, { Product: [1] }],
      ['Multiply backward', 'Multiply each y by the next x. These products add to 11.', { y: [1,1,4], NextX: [5,2,1], Product: [5,2,4] }, { Product: [0,1,2] }],
      ['Halve the difference', 'The absolute difference is twice the area. Divide 12 by 2 to get 6 square units.', { Sums: [23,11], Difference: [12], Area: [6] }, { Area: [0] }],
    ],
    quiz: ['The two shoelace sums are 9 and 25. What is the area?', '8', '16', '−8', 'Take the absolute difference 16 and divide by two.'],
  },

  // Randomized algorithms. The displayed draws describe one reproducible run.
  'fisher-yates': {
    lines: [1, 2, 3, 3],
    steps: [
      ['Shrink a random pool', 'Shuffle A through D. At each step choose uniformly from index 0 through the current end, including the end itself.', { Index: [0,1,2,3], Pool: ['A','B','C','D'] }, { Pool: [3] }],
      ['Draw index 1', 'Swap B with D. Freeze B in the final slot so it cannot be drawn twice.', { Pool: ['A','D','C','B'], Fixed: ['B'] }, { Pool: [1,3] }],
      ['Draw index 2', 'The available range is now 0 through 2. C swaps with itself. This draw is necessary for a uniform shuffle.', { Pool: ['A','D','C','B'], Fixed: ['C','B'] }, { Pool: [2] }],
      ['Draw index 0', 'Swap A with D. The one remaining item is forced. These three draws have probability 1/4 × 1/3 × 1/2 = 1/24.', { Order: ['D','A','C','B'] }, { Order: [0,1] }],
    ],
    quiz: ['In Fisher–Yates with three unfixed elements, how many indices are eligible for the next swap?', '3', '2', '1', 'The current final index remains eligible for a swap with itself.'],
  },
  'reservoir-sampling': {
    lines: [4, 6, 7, 7],
    steps: [
      ['Fill two slots', 'Keep a uniform sample of two items from a stream of unknown length. Store the first two arrivals directly.', { Stream: ['A','B'], Sample: ['A','B'] }, { Sample: [0,1] }],
      ['Give C a fair chance', 'For arrival number 3, draw uniformly from 1 through 3. A draw of 2 replaces the second slot with C.', { Arrival: ['C'], Draw: [2], Sample: ['A','C'] }, { Sample: [1] }],
      ['Allow an item to pass', 'D arrives fourth. Draw 3 from 1 through 4. It exceeds the sample size, so the sample stays unchanged.', { Arrival: ['D'], Draw: [3], Sample: ['A','C'] }, { Draw: [0] }],
      ['Replace the first slot', 'For E the draw is 1. The sample becomes E and C. Each item has a 2/5 chance of surviving five arrivals.', { Arrival: ['E'], Draw: [1], Sample: ['E','C'] }, { Sample: [0] }],
    ],
    quiz: ['With three reservoir slots, what is the probability that item 12 enters when it arrives?', '3/12', '1/12', '3/11', 'Three of the twelve equally likely draws name a slot.'],
  },
  'monte-carlo': {
    lines: [3, 5, 6, 7],
    steps: [
      ['Sample a unit square', 'Estimate π using a quarter circle of radius 1. Each column shows one uniform random point inside the unit square.', { x: [0.2,0.6,0.9,0.4], y: [0.3,0.7,0.8,0.5] }, { x: [0], y: [0] }],
      ['Measure squared distance', 'Compute x² + y² for each point. A value at most 1 places the point inside the quarter circle or on its arc.', { Squared: [0.13,0.85,1.45,0.41] }, { Squared: [2] }],
      ['Estimate the area fraction', 'Only the third point falls outside. Three hits in four trials give an area estimate of 0.75.', { Hit: ['Yes','Yes','No','Yes'], Fraction: [0.75] }, { Hit: [0,1,3] }],
      ['Scale up to the full circle', 'The true quarter-circle area is π/4. Multiply the sample fraction by four to estimate π as 3. Larger independent samples usually improve precision.', { Hits: [3], Trials: [4], Estimate: [3] }, { Estimate: [0] }],
    ],
    quiz: ['A quarter-circle test records 785 hits among 1000 unit-square samples. What is the estimate of π?', '3.14', '0.785', '3.925', 'Multiply the hit fraction 0.785 by four.'],
  },
  'las-vegas-pivot': {
    lines: [2, 4, 2, 6],
    steps: [
      ['Choose a random pivot', 'Find the third smallest key. A random draw selects 8. The split may be uneven, but comparisons still place every key correctly.', { Keys: [8,2,6,1,4], Rank: [3] }, { Keys: [0] }],
      ['Discard only proven ranks', 'All four other keys are smaller than 8. Keep rank 3 and repeat on those four keys.', { Lower: [2,6,1,4], Pivot: [8], Rank: [3] }, { Pivot: [0] }],
      ['Try another pivot', 'The next draw selects 2. Only 1 is smaller, so 2 holds rank 2. Seek the first smallest key on the right.', { Lower: [1], Pivot: [2], Upper: [6,4] }, { Upper: [0,1] }],
      ['Certify the answer', 'A draw of 4 gives an empty lower part. It is the smallest remaining key and third smallest overall. Different draws can change the work, but the answer stays 4.', { Pivot: [4], Upper: [6], Answer: [4] }, { Answer: [0] }],
    ],
    quiz: ['What can change between runs of randomized Quickselect on the same keys and rank?', 'Comparison count', 'Correct answer', 'Requested rank', 'Random pivots change partition sizes. The rank test still selects the same value.'],
  },

  // Parallel and distributed computation
  mapreduce: {
    lines: [1, 3, 4, 6],
    steps: [
      ['Split the input', 'Count words across two workers. Each gets a separate chunk so both can read at the same time.', { WorkerA: ['red','blue','red'], WorkerB: ['blue','red','gold'] }, { WorkerA: [0,2], WorkerB: [1] }],
      ['Map each word to a count', 'Emit one key and a value of 1 per occurrence. Neither worker needs to know what the other worker saw.', { WorkerA: ['red·1','blue·1','red·1'], WorkerB: ['blue·1','red·1','gold·1'] }, { WorkerB: [2] }],
      ['Shuffle by key', 'Send every pair with a given word to the same reducer. Three red values arrive from the two workers.', { red: [1,1,1], blue: [1,1], gold: [1] }, { red: [0,1,2] }],
      ['Reduce each group', 'Sum the values independently for each key. The three counts add to the original six words.', { Word: ['red','blue','gold'], Count: [3,2,1] }, { Count: [0,1,2] }],
    ],
    quiz: ['What must the shuffle stage group together for a distributed word count?', 'Pairs for the same word', 'Words of equal length', 'Pairs from one input file', 'One reducer needs all counts for its word, regardless of which worker emitted them.'],
  },
  'parallel-merge-sort': {
    lines: [3, 4, 7, 7],
    steps: [
      ['Give workers separate chunks', 'Split eight numbers into four pairs. Each worker can sort its pair without reading any other pair.', { Values: [8,3,7,1,6,2,5,4], Worker: ['A','A','B','B','C','C','D','D'] }, { Values: [0,1] }],
      ['Sort the pairs concurrently', 'Each pair now has its smaller value first. A merge can begin as soon as both of its input pairs are ready.', { Left: [3,8,1,7], Right: [2,6,4,5] }, { Left: [0,2], Right: [0,2] }],
      ['Merge two pairs per side', 'Compare the front values and take the smaller repeatedly. The left and right merges use disjoint output regions and can run together.', { Left: [1,3,7,8], Right: [2,4,5,6] }, { Left: [0], Right: [0] }],
      ['Combine the sorted halves', 'The last merge depends on both halves. Take 1 from the left, then 2 from the right and continue until every value appears once.', { Output: [1,2,3,4,5,6,7,8] }, { Output: [0,1] }],
    ],
    quiz: ['Four sorted runs merge in pairs each round. How many merge rounds produce one run?', '2', '3', '4', 'The first round gives two runs, and the second combines them.'],
  },
  'producer-consumer': {
    lines: [1, 4, 3, 9, 4],
    steps: [
      ['Track two kinds of permits', 'A bounded queue holds two items. A producer needs a free slot permit. A consumer needs a filled slot permit.', { Queue: ['·','·'], Free: [2], Filled: [0] }, { Free: [0] }],
      ['Write under a lock', 'For each of A and B, reserve space, lock the queue, append and unlock. Signal one filled slot after each write.', { Queue: ['A','B'], Free: [0], Filled: [2] }, { Queue: [0,1] }],
      ['Wait outside the lock', 'C cannot enter a full queue. The producer waits for space without holding the queue lock, leaving a consumer free to act.', { Queue: ['A','B'], Waiting: ['C'], Free: [0] }, { Free: [0] }],
      ['Release space after reading', 'A consumer claims a filled permit, removes A under the lock and signals one free slot. B is now first.', { Queue: ['B','·'], Free: [1], Filled: [1] }, { Free: [0] }],
      ['Resume the producer', 'The producer claims that space and appends C. The next consumer will receive B before C.', { Queue: ['B','C'], Free: [0], Filled: [2] }, { Queue: [1] }],
    ],
    quiz: ['Why should a producer wait for space before locking a full queue?', 'A consumer needs the lock to free space', 'It makes the queue larger', 'It changes FIFO order', 'Waiting while holding the lock can prevent the consumer from ever removing an item.'],
  },
  'dining-philosophers': {
    lines: [2, 3, 5, 9],
    steps: [
      ['Spot a circular wait', 'Five diners sit around five forks. If each holds one fork and waits for the next, nobody can eat or release a fork.', { Diners: ['A','B','C','D','E'], Holds: [1,2,3,4,5], Needs: [2,3,4,5,1] }, { Needs: [4], Holds: [0] }],
      ['Request a pair together', 'Restart with all forks free. A waiter queues requests in arrival order and reserves both forks atomically for A.', { Fork: [1,2,3,4,5], Owner: ['A','A','·','·','·'], Waiting: ['B','C','D','E'] }, { Owner: [0,1] }],
      ['Wait without holding a fork', 'B needs 2 and 3. Fork 2 is busy, so B waits with neither fork. Later requests cannot jump ahead of B.', { Fork: [1,2,3,4,5], Owner: ['A','A','·','·','·'], Waiting: ['B','C','D','E'] }, { Waiting: [0], Fork: [1,2] }],
      ['Release both and advance', 'When A finishes, the waiter gives B both forks. With finite meals and a fair queue, every request eventually reaches the front.', { Fork: [1,2,3,4,5], Owner: ['·','B','B','·','·'], Waiting: ['C','D','E'] }, { Owner: [1,2] }],
    ],
    quiz: ['What prevents circular wait when a waiter grants both forks together?', 'No diner waits while holding one fork', 'There is an extra fork', 'Meals take equal time', 'A diner either has the pair to eat or holds neither resource.'],
  },

  // Machine learning
  'gradient-descent': {
    lines: [1, 3, 4, 6, 3],
    steps: [
      ['Fit a line to one point', 'For x = 2 and y = 5, predict wx + b. Start with both parameters zero and use half the squared prediction error as loss.', { Input: [2], Target: [5], Params: [0,0] }, { Params: [0,1] }],
      ['Measure the error', 'The prediction is 0. Subtract the target to get −5. Squaring and halving gives loss 12.5.', { Predicted: [0], Error: [-5], Loss: [12.5] }, { Error: [0] }],
      ['Compute both slopes', 'The weight derivative is error times x, giving −10. The bias derivative equals the error, −5.', { Parameter: ['w','b'], Gradient: [-10,-5] }, { Gradient: [0,1] }],
      ['Step downhill', 'Subtract 0.1 times each derivative from the old parameters. The weight becomes 1 and the bias becomes 0.5.', { Parameter: ['w','b'], Updated: [1,0.5] }, { Updated: [0,1] }],
      ['Check the new prediction', 'The model now predicts 1 × 2 + 0.5 = 2.5. Its loss drops from 12.5 to 3.125 after this update.', { Predicted: [2.5], Error: [-2.5], Loss: [3.125] }, { Loss: [0] }],
    ],
    quiz: ['A weight is 3, its gradient is 4 and the learning rate is 0.25. What is the updated weight?', '2', '4', '1', 'Subtract 0.25 × 4 from the old weight of 3.'],
  },
  'k-means': {
    lines: [1, 4, 9, 4, 5],
    steps: [
      ['Choose two starting centers', 'Group four points along a line. Start centers A and B at 1 and 3, respectively.', { Point: [1,3,9,11], Center: [1,3] }, { Point: [0,1] }],
      ['Assign each point', 'Use distance to the nearest center. Even 9 and 11 are closer to 3 than to 1, so cluster B gets three points.', { Point: [1,3,9,11], Cluster: ['A','B','B','B'] }, { Cluster: [1,2,3] }],
      ['Move centers to the means', 'A stays at 1. B moves to (3 + 9 + 11) ÷ 3 = 23/3. The midpoint between centers is now 13/3.', { Cluster: ['A','B'], Center: [1,'23/3'] }, { Center: [1] }],
      ['Reassign with the new centers', 'Point 3 is closer to 1 than to 23/3, so it switches to A. Both clusters now have two members.', { Point: [1,3,9,11], Cluster: ['A','A','B','B'] }, { Point: [1] }],
      ['Check for stability', 'The new means are 2 and 10. Their midpoint is 6, which keeps every assignment unchanged on the next pass.', { A: [1,3], B: [9,11], Center: [2,10] }, { Center: [0,1] }],
    ],
    quiz: ['A one-dimensional K-means cluster contains 2, 5 and 11. Where does its center move?', '6', '5', '9', 'The arithmetic mean is (2 + 5 + 11) ÷ 3 = 6.'],
  },
  knn: {
    lines: [1, 3, 5, 7],
    steps: [
      ['Place a query', 'Predict the color at position 6 using the three nearest labeled points on a line.', { Point: [1,4,7,9,11], Color: ['Blue','Red','Blue','Red','Blue'], Query: [6] }, { Query: [0] }],
      ['Compute distances', 'Take the absolute difference from 6. Position 7 is closest, just one unit away.', { Point: [1,4,7,9,11], Distance: [5,2,1,3,5] }, { Distance: [2] }],
      ['Select three neighbors', 'The shortest distances are 1, 2 and 3. The tie at distance 5 has no effect on the selection.', { Point: [7,4,9], Distance: [1,2,3], Color: ['Blue','Red','Red'] }, { Color: [0,1,2] }],
      ['Take a majority vote', 'Two of the three neighbors are red. The prediction is red even though the single closest point is blue.', { Color: ['Blue','Red'], Votes: [1,2] }, { Votes: [1] }],
    ],
    quiz: ['With k = 3 and equally weighted neighbor labels A, B, B in distance order, which label wins?', 'B', 'A', 'Tie', 'Each of the three neighbors has one vote. B receives two.'],
  },
  'decision-tree-induction': {
    lines: [7, 6, 8, 3],
    steps: [
      ['Measure uncertainty', 'Predict whether to play from sky and wind. Two yes and two no examples make the starting entropy one bit.', { Sky: ['Sun','Rain','Sun','Rain'], Wind: ['Low','Low','High','High'], Play: ['Yes','No','Yes','No'] }, { Play: [0,2] }],
      ['Try a wind split', 'Each wind group contains one yes and one no. The weighted child entropy is still one bit, so information gain is zero.', { Low: ['Yes','No'], High: ['Yes','No'], Gain: [0] }, { Gain: [0] }],
      ['Try a sky split', 'Both sunny examples are yes and both rainy examples are no. Each group is pure. Child entropy drops to zero.', { Sun: ['Yes','Yes'], Rain: ['No','No'], Gain: [1] }, { Gain: [0] }],
      ['Make leaves', 'Choose sky for its higher information gain. Stop splitting each pure branch. A rainy example now follows the no leaf.', { Root: ['Sky'], Branch: ['Sun','Rain'], Leaf: ['Yes','No'] }, { Branch: [1], Leaf: [1] }],
    ],
    quiz: ['A node has entropy 0.9 bits and weighted child entropy 0.3 bits. What is its information gain?', '0.6 bits', '1.2 bits', '0.3 bits', 'Subtract the weighted child entropy from the parent entropy.'],
  },
  perceptron: {
    lines: [3, 5, 6, 3],
    steps: [
      ['Start with a linear score', 'Use labels +1 and −1. Predict +1 when wx + b is at least zero. Begin with weight 1 and bias 0.', { Parameter: ['w','b'], Value: [1,0] }, { Value: [0,1] }],
      ['Find a mistake', 'An example at x = 2 has label −1. Its score is 2, so the model predicts +1 incorrectly.', { Input: [2], Actual: [-1], Predicted: ['+1'] }, { Predicted: [0] }],
      ['Correct the boundary', 'At learning rate 1, add label times input to the weight and add the label to the bias. The new values are 1 − 2 and 0 − 1.', { Parameter: ['w','b'], Change: [-2,-1], Updated: [-1,-1] }, { Updated: [0,1] }],
      ['Check the new score', 'The score at 2 is now −1 × 2 − 1 = −3. It predicts −1 correctly, so another visit causes no change.', { Score: [-3], Actual: [-1], Predicted: [-1] }, { Actual: [0], Predicted: [0] }],
    ],
    quiz: ['For a mistake with label +1, input 3 and learning rate 0.5, what change is added to the perceptron weight?', '+1.5', '−1.5', '+0.5', 'Multiply the learning rate, true label and input to get 0.5 × 1 × 3 = 1.5.'],
  },
}
