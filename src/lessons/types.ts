// Each frame is one illustrated step of a worked example.
// Short tiles are laid out in a row. Use multiple rows for a table or parallel sequences.
export type Frame = [
  heading: string, explanation: string,
  rows: Record<string, (number | string)[]>,
  focus?: Record<string, number[]> // zero-based indices, keyed by row label
]
export type Guide = {
  steps: Frame[]
  // A compact decision or calculation about the worked example.
  quiz: [question: string, correct: string, alternative: string, another: string, why: string]
}
export type Guides = Record<string, Guide>
