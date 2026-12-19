# AlgoNerve

By **Vaibhav Kushwaha**

[Open AlgoNerve](https://algonerve.vercel.app/) · [Try Binary Search](https://algonerve.vercel.app/visualize/binary-search) · [Read the guide](https://algonerve.vercel.app/documentation)

AlgoNerve teaches data structures and algorithms through **212 illustrated lessons in 33 chapters**. Step through an example, predict what changes next, then check the diagram and pseudocode.

![AlgoNerve interactive sorting demonstration](./public/share.png)

Use the two controls below the homepage illustration to switch between bubble sort and a shortest-path graph. On the graph, choose a destination to see the cheapest route and its cost.

## Try a lesson

Open **Binary Search** and look for 22. The first middle value is 14. Before you advance, decide which values can be ruled out. Use **Edit input** to try a target that falls between two values and see what happens when the search interval becomes empty.

- **59 lessons** run algorithms in the browser and highlight the corresponding pseudocode. **50** of these let you change the inputs. For example, try descending order in [Bubble Sort](https://algonerve.vercel.app/visualize/bubble-sort) or switch graphs in [Breadth-First Search](https://algonerve.vercel.app/visualize/bfs).
- **153 lessons** use fixed, illustrated examples with the corresponding pseudocode highlighted at each step. In [KMP](https://algonerve.vercel.app/visualize/kmp), follow the pattern and prefix table to see how a mismatch affects the next comparison.

Use **Back**, **Next**, or the numbered timeline to inspect a step. Press **Play** for automatic playback and choose a speed from 0.5× to 4×. Long lessons also have a slider.

## Study tools

| Section | What you can do |
| --- | --- |
| [Learn](https://algonerve.vercel.app/) | Browse chapters in a grid or list, search for a topic, or resume your last lesson. |
| [Practice](https://algonerve.vercel.app/practice) | Identify algorithms from a diagram and a clue. |
| [Cheatsheets](https://algonerve.vercel.app/cheatsheets) | Filter lessons, compare time and space complexity, and print pseudocode. |
| [Challenges](https://algonerve.vercel.app/challenges) | Predict an outcome, check the explanation, and retry a round. |
| [Progress](https://algonerve.vercel.app/progress) | Review chapter completion, the last seven days of activity, and quiz scores. |

Reaching the last step completes a lesson. The browser saves your steps, inputs, results, and preferences locally. **Reset progress** asks for confirmation before clearing learning history and inputs in this browser. It keeps your theme.

## Keyboard controls

| Key | Action |
| --- | --- |
| Ctrl / Cmd + K | Search for a lesson |
| ← / → | Step backward or forward |
| Space | Play or pause when focus is outside a control |
| R | Restart the example |
| Backtick | Open or close the interactive console |
| Esc | Dismiss the open dialog or menu |

In the console, enter `run binary-search`, then `next`. Type `help` for the full command list.

## Run locally

Use Node.js 24 and npm. Open the folder containing `package.json` in Antigravity or your preferred editor and run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The app runs entirely in the browser and needs no API keys or database.

## Verify a build

```sh
npm run lint
npm test
npm run build
npm run preview
```

The course tests render every default step, check lesson and quiz coverage, and exercise algorithm results, input validation, and playback. To test navigation, persistence, quizzes, and mobile controls in Chromium, leave the preview running and run these commands in a second terminal with a Python environment active.

```sh
python -m pip install playwright
python -m playwright install chromium
python -B tests/browser.py http://localhost:4173
```

Use the preview URL Vite printed if its port differs.

## Project layout

The app uses React 19, TypeScript, Vite, React Router, Zustand, CSS, and SVG. It uses system fonts, with indigo and midnight themes shared with [DSAlgo Lab](https://dsalgolab.vercel.app/) and [AlgoHub](https://algohub-auggie.vercel.app/).

| Path | Contents |
| --- | --- |
| `src/catalog.ts`, `src/algorithms/types.ts` | Chapter order, lesson IDs, descriptions, and complexity |
| `src/algorithms/`, `src/store/`, `src/inputs/` | Algorithm steps, playback, and input validation |
| `src/visualizers/`, `src/art/`, `src/Tiles.tsx` | Diagrams and chapter illustrations |
| `src/lessons/`, `src/code.ts` | Worked examples, teaching notes, and pseudocode |
| `src/pages/`, `src/study/`, `src/progress.ts` | Lesson pages, quizzes, charts, and local progress |
| `tests/` | Course checks and browser tests |

Vercel builds with `npm run build` and serves `dist/`. The rewrite in `vercel.json` lets visitors open or refresh lesson URLs such as `/visualize/binary-search` directly.
