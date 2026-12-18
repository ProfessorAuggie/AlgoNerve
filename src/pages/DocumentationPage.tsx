import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CircleHelp, Keyboard, Terminal } from 'lucide-react'
import { lessons, chapters, lessonPath } from '../catalog'
import { hasInput } from '../inputs/config'
import { useProgress } from '../progress'

const shortcuts = [
  ['Ctrl / ⌘ + K', 'Find a lesson by name, topic or tag'],
  ['← / →', 'Move one step back or forward'],
  ['Space', 'Play or pause the lesson'],
  ['R', 'Restart this example'],
  ['Backtick', 'Open or close the console'],
  ['Esc', 'Dismiss the current dialog or menu'],
]
const examples = [
  ['list sorting', 'List lesson IDs in a chapter. Use list to see the entire course.'],
  ['search tree', 'Find algorithms by keyword.'],
  ['visualize binary-search', 'Open a lesson by ID. The run command does the same thing.'],
  ['input 5,9,12,22,34', 'Replace the data in an array lesson. Use Edit input to set a target or sort direction.'],
  ['play / pause', 'Start or pause playback.'],
  ['prev / next / reset', 'Go back, advance or restart.'],
  ['speed 400', 'Change the delay between steps to 400 milliseconds.'],
  ['theme toggle', 'Switch themes. You can also use theme light or theme dark.'],
  ['help / clear / exit', 'List commands, clear the log or close the console.'],
]

export function DocumentationPage({openConsole}: {openConsole:()=>void}) {
  const {last} = useProgress()
  return <main className="study">
    <div className="study__inner documentation">
      <header className="study__head">
        <h1><CircleHelp className="icon"/>AlgoNerve guide</h1>
        <Link to={lessonPath(last ?? lessons[0].id)} className="btn study__resume"><BookOpen className="icon"/><span>Learn</span></Link>
      </header>
      <section className="card">
        <h2>Try a binary search</h2>
        <p>Look for 22 in a sorted list. Check the middle value, then predict which half can be ruled out. Use <b>Next</b> to see the decision in the diagram and the matching line of pseudocode.</p>
        <p>Use <b>Edit input</b> to try a target that is missing. Use Back to revisit a decision, or press <b>Play</b> and watch the search interval shrink. Use the speed menu to slow down or speed up playback.</p>
        <Link className="btn btn--primary" to={lessonPath('binary-search')}>Open Binary Search <ArrowRight className="icon"/></Link>
      </section>
      <section className="card">
        <h2>Explore the course</h2>
        <p>Browse {lessons.length} lessons in {chapters.length} chapters. In {lessons.filter(l => hasInput(l.id)).length} lessons you can change the input and run the algorithm again. The others use a fixed example to show how the state changes.</p>
        <p>Choose a numbered step to jump to it. Long lessons also have a slider. The last step marks a lesson complete. On a phone, use the menu at the top left to open another chapter.</p>
        <p><Link to="/practice">Practice</Link> identifying algorithms from diagrams. Try <Link to="/challenges">Challenges</Link> to predict results, or use <Link to="/cheatsheets">Cheatsheets</Link> to compare complexity and pseudocode.</p>
        <p>Your browser saves your place, inputs and scores locally. <Link to="/progress">Progress</Link> shows your activity by chapter and day. Reset clears your learning history on this device and keeps your theme.</p>
      </section>
      <section className="card">
        <h2><Keyboard className="icon"/>Keyboard shortcuts</h2>
        <p>Lesson shortcuts work when you are outside text fields and dialogs. Space activates a focused button.</p>
        <dl>{shortcuts.map(([key,desc]) => <div key={key}><dt><kbd>{key}</kbd></dt><dd>{desc}</dd></div>)}</dl>
      </section>
      <section className="card">
        <h2><Terminal className="icon"/>Interactive console</h2>
        <p>Type one command at a time and press Enter. Use the up and down arrows to revisit earlier commands.</p>
        <dl>{examples.map(([key,desc]) => <div key={key}><dt><code>{key}</code></dt><dd>{desc}</dd></div>)}</dl>
        <button className="btn" onClick={openConsole}>Open console <ArrowRight className="icon"/></button>
      </section>
      <p>AlgoNerve by <strong>Vaibhav Kushwaha</strong></p>
    </div>
  </main>
}
