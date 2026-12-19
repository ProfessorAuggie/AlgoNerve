import type { Step, BacktrackingPayload } from './types';

// Enumerate every solution. On larger boards the first search is shown in
// detail, then only complete boards are copied into the playback timeline.
export function generateNQueensSteps(n: number): Step[] {
  const steps: Step[] = []
  const grid = Array.from({ length: n }, () => Array<number>(n).fill(0))
  const queens: Array<[number, number]> = []
  let solutionsCount = 0
  const detailed = () => n < 6 || solutionsCount === 0

  function record(action: string, description: string, codeLine: number, row?: number, col?: number) {
    const payload: BacktrackingPayload = {
      grid: grid.map(cells => cells.slice()),
      currentQueens: queens.slice(),
      solutionsCount, row, col,
    }
    steps.push({ id: steps.length, action, description, codeLine, payload })
  }

  function solve(col: number): void {
    if (col >= n) {
      solutionsCount++
      const explanation = n >= 6 && solutionsCount === 1
        ? 'The search keeps backtracking. From here, playback skips intermediate attempts and shows every remaining solution.'
        : 'Each row and column has one queen, and no two queens share a diagonal.'
      record('solution-found', `Solution #${solutionsCount}. ${explanation}`, 2)
      return
    }

    if (detailed()) record('process-col', `Look for a safe row in column ${col}.`, 3, undefined, col)
    for (let row = 0; row < n; row++) {
      if (detailed()) {
        grid[row][col] = 2
        record('check-placement', `Test row ${row}, column ${col} for a conflict.`, 4, row, col)
        grid[row][col] = 0
      }
      // Each earlier column contains exactly one queen.
      const conflict = queens.find(([r, c]) => row === r || Math.abs(row - r) === col - c)
      if (conflict) {
        if (detailed()) {
          const direction = row === conflict[0] ? 'row' : 'diagonal'
          record('conflict', `The queen at [${conflict.join(', ')}] attacks this square along the same ${direction}. Skip it.`, 4, row, col)
        }
        continue
      }

      grid[row][col] = 1
      queens.push([row, col])
      if (detailed()) record('place-queen', `Place a queen at [${row}, ${col}]. The square is safe.`, 5, row, col)
      solve(col + 1)
      grid[row][col] = 0
      queens.pop()
      if (detailed()) record('backtrack', `Remove the queen at [${row}, ${col}] to try another placement.`, 7, row, col)
    }
  }

  record('init', `Place ${n} queens on a ${n} × ${n} board so no two attack each other.`, 1)
  solve(0)
  record('done', `The search found ${solutionsCount} solutions. Backtracking removed every queen and restored the empty board.`, 9)
  return steps
}

// ─── Sudoku Solver ──────────────────────────────────────────────────────────
export function generateSudokuSolverSteps(): Step[] {
  const steps: Step[] = [];
  let stepId = 0;

  // Mostly-solved 9x9 Sudoku board
  const grid: number[][] = [
    [5, 3, 0, 6, 7, 8, 9, 1, 2],
    [6, 0, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 0, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 0, 3, 5],
    [3, 4, 5, 0, 8, 6, 1, 7, 9]
  ];

  const initialGrid = grid.map(r => [...r]);

  steps.push({
    id: stepId++,
    action: 'init',
    description: 'Initialize Sudoku Solver with a 9x9 grid. Gray numbers are pre-filled.',
    codeLine: 1,
    payload: {
      grid: grid.map(r => [...r]),
      initialGrid: initialGrid.map(r => [...r]),
      conflictCell: null
    } as BacktrackingPayload
  });

  // Find conflicts
  function getConflict(r: number, c: number, val: number): [number, number] | null {
    // Check row
    for (let col = 0; col < 9; col++) {
      if (col !== c && grid[r][col] === val) return [r, col];
    }
    // Check col
    for (let row = 0; row < 9; row++) {
      if (row !== r && grid[row][c] === val) return [row, c];
    }
    // Check 3x3 box
    const br = Math.floor(r / 3) * 3;
    const bc = Math.floor(c / 3) * 3;
    for (let row = br; row < br + 3; row++) {
      for (let col = bc; col < bc + 3; col++) {
        if ((row !== r || col !== c) && grid[row][col] === val) return [row, col];
      }
    }
    return null;
  }

  function solve(): boolean {
    // Find empty cell
    let r = -1;
    let c = -1;
    let foundEmpty = false;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (grid[i][j] === 0) {
          r = i;
          c = j;
          foundEmpty = true;
          break;
        }
      }
      if (foundEmpty) break;
    }

    if (!foundEmpty) {
      return true; // Solved!
    }

    steps.push({
      id: stepId++,
      action: 'select-cell',
      description: `Select empty cell at [Row ${r + 1}, Col ${c + 1}] to solve.`,
      codeLine: 2,
      payload: {
        grid: grid.map(rowArr => [...rowArr]),
        row: r,
        col: c,
        initialGrid: initialGrid.map(rowArr => [...rowArr]),
        conflictCell: null
      } as BacktrackingPayload
    });

    for (let num = 1; num <= 9; num++) {
      // Try placing num
      grid[r][c] = num;
      
      const conflict = getConflict(r, c, num);

      if (!conflict) {
        steps.push({
          id: stepId++,
          action: 'place-digit',
          description: `Digit ${num} is valid at [Row ${r + 1}, Col ${c + 1}]. Try placing it.`,
          codeLine: 6,
          payload: {
            grid: grid.map(rowArr => [...rowArr]),
            row: r,
            col: c,
            initialGrid: initialGrid.map(rowArr => [...rowArr]),
            conflictCell: null
          } as BacktrackingPayload
        });

        if (solve()) {
          return true;
        }

        // Backtrack
        grid[r][c] = 0;
        steps.push({
          id: stepId++,
          action: 'backtrack',
          description: `Path failed. Backtrack: clear [Row ${r + 1}, Col ${c + 1}] and try next number.`,
          codeLine: 8,
          payload: {
            grid: grid.map(rowArr => [...rowArr]),
            row: r,
            col: c,
            initialGrid: initialGrid.map(rowArr => [...rowArr]),
            conflictCell: null
          } as BacktrackingPayload
        });
      } else {
        // Conflict
        steps.push({
          id: stepId++,
          action: 'conflict',
          description: `Conflict! Cannot place ${num} at [Row ${r + 1}, Col ${c + 1}] due to duplicate at [Row ${conflict[0] + 1}, Col ${conflict[1] + 1}].`,
          codeLine: 5,
          payload: {
            grid: grid.map(rowArr => [...rowArr]),
            row: r,
            col: c,
            initialGrid: initialGrid.map(rowArr => [...rowArr]),
            conflictCell: [conflict[0], conflict[1]]
          } as BacktrackingPayload
        });
        grid[r][c] = 0; // reset
      }
    }

    return false;
  }

  const success = solve();

  steps.push({
    id: stepId++,
    action: 'done',
    description: success ? 'Sudoku solved successfully!' : 'No solution found for this Sudoku grid.',
    codeLine: 12,
    payload: {
      grid: grid.map(rowArr => [...rowArr]),
      initialGrid: initialGrid.map(rowArr => [...rowArr]),
      conflictCell: null
    } as BacktrackingPayload
  });

  return steps;
}

// ─── Rat in a Maze ──────────────────────────────────────────────────────────
export function generateRatInAMazeSteps(): Step[] {
  const steps: Step[] = [];
  let stepId = 0;

  // 5x5 Maze grid
  // 0: Walkable, 1: Wall
  const maze: number[][] = [
    [0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0],
    [1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0]
  ];

  const n = maze.length;
  // Visited grid for visualization
  // 0: Empty, 1: Wall, 2: Current Rat, 3: Path, 4: Backtracked Dead-end
  const grid = maze.map(row => [...row]);

  steps.push({
    id: stepId++,
    action: 'init',
    description: `Start at [Row 1, Col 1]. The cheese is at [Row ${n}, Col ${n}].`,
    codeLine: 1,
    payload: {
      grid: grid.map(r => [...r]),
      row: 0,
      col: 0
    } as BacktrackingPayload
  });

  function isSafe(r: number, c: number): boolean {
    return r >= 0 && r < n && c >= 0 && c < n && grid[r][c] === 0;
  }

  function solve(r: number, c: number): boolean {
    // If reached destination
    if (r === n - 1 && c === n - 1) {
      grid[r][c] = 3; // Mark destination as path
      steps.push({
        id: stepId++,
        action: 'solution-found',
        description: 'Cheese reached! Rat found the exit path.',
        codeLine: 2,
        payload: {
          grid: grid.map(row => [...row]),
          row: r,
          col: c
        } as BacktrackingPayload
      });
      return true;
    }

    // Mark current cell as visited path (3)
    grid[r][c] = 3;
    steps.push({
      id: stepId++,
      action: 'move',
      description: `Move rat to cell [Row ${r + 1}, Col ${c + 1}].`,
      codeLine: 3,
      payload: {
        grid: grid.map(row => [...row]),
        row: r,
        col: c
      } as BacktrackingPayload
    });

    // Define directions: Down, Right, Up, Left
    const dirs = [
      { dr: 1, dc: 0, name: 'Down' },
      { dr: 0, dc: 1, name: 'Right' },
      { dr: -1, dc: 0, name: 'Up' },
      { dr: 0, dc: -1, name: 'Left' }
    ];

    for (const dir of dirs) {
      const nextR = r + dir.dr;
      const nextC = c + dir.dc;

      const outside = nextR < 0 || nextR >= n || nextC < 0 || nextC >= n;
      steps.push({
        id: stepId++,
        action: 'check-cell',
        description: outside ? `Moving ${dir.name} leaves the maze. Skip this direction.`
          : `Check if moving ${dir.name} to [Row ${nextR + 1}, Col ${nextC + 1}] is valid.`,
        codeLine: 5,
        payload: {
          grid: grid.map(row => [...row]),
          row: outside ? r : nextR,
          col: outside ? c : nextC
        } as BacktrackingPayload
      });

      if (isSafe(nextR, nextC)) {
        if (solve(nextR, nextC)) {
          return true;
        }
      }
    }

    // Backtrack: mark current cell as dead-end (4)
    grid[r][c] = 4;
    steps.push({
      id: stepId++,
      action: 'backtrack',
      description: `No valid moves from [Row ${r + 1}, Col ${c + 1}]. Backtrack rat.`,
      codeLine: 9,
      payload: {
        grid: grid.map(row => [...row]),
        row: r,
        col: c
      } as BacktrackingPayload
    });

    return false;
  }

  const success = solve(0, 0);

  steps.push({
    id: stepId++,
    action: 'done',
    description: success ? 'Maze search complete! Solved.' : 'No solution exists for this maze layout.',
    codeLine: 11,
    payload: {
      grid: grid.map(row => [...row]),
      row: undefined,
      col: undefined
    } as BacktrackingPayload
  });

  return steps;
}
