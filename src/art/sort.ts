// Arrange the first two values out of order so the first comparison animates
// and Restart always brings the learner back to the first comparison.
type Frame = {values: number[], i: number, end: number, swap: boolean}
function bubbleTrace() {
  const a = [5, 2, 7, 3, 6, 1, 4]
  const frames: Frame[] = []
  for (let end=a.length-1; end>0; end--) {
    let moved = false
    for (let i=0; i<end; i++) {
      const swap = a[i] > a[i+1]
      frames.push({values:a.slice(), i, end, swap})
      if (!swap) continue
      const left = a[i]
      a[i] = a[i+1]
      a[i+1] = left
      moved = true
    }
    if (!moved) break
  }
  frames.push({values:a, i:-1, end:-1, swap:false})
  return frames
}

const trace = bubbleTrace()
export const last = trace.length-1
// The two ground axes rise and fall by one for every four screen units.
const slot = (i: number) => [92+76*i, 336-19*i]
const height = (n: number) => 26+14*n
function color(j: number, {i,end}: Frame) {
  if (j>end) return 'placed'
  return j===i || j===i+1 ? 'pair' : 'waiting'
}
function markers(frame: Frame) {
  return frame.values.map((_,j)=>{
    const [x,y] = slot(j)
    return `<path class="sort-mark ${color(j,frame)}" d="M${x+12} ${y+9.5}l28 -7"/>`
  }).join('')
}
function block(value: number, j: number, frame: Frame, before: Frame) {
  const [x,y] = slot(j)
  const z = height(value)
  const from = before.values.indexOf(value)
  const motion = j===from ? '' : j>from ? 'pass-behind' : 'pass-ahead'
  const [u,v] = slot(from)
  return `<g class="sort-block ${color(j,frame)} was-${color(from,before)} ${motion}" transform="translate(${x} ${y})"
      style="--from-x:${u-x}px;--from-y:${v-y}px">
    <g class="sort-shift">
      <path class="sort-side" d="M0 0 -52 -13v-${z}l52 13Z"/>
      <path stroke="none" fill="url(#sort-hatch)" d="M0 0 -52 -13v-${z}l52 13Z"/>
      <path class="sort-face" d="M0 0 52 -13v-${z}l-52 13Z"/>
      <path class="sort-top" d="M0 -${z}l52 -13 -52 -13 -52 13Z"/>
      <text class="sort-value" transform="matrix(1 -.25 0 1 26 ${26-z-6.5})">${value}</text>
    </g></g>`
}

function callout({values,i,swap}: Frame, word: string) {
  const complete = i===-1
  const top = (j: number) => slot(j)[1] - height(values[j]) - 37
  const x = complete ? 320 : slot(i)[0]+38
  const y = complete ? 73 : Math.max(22, Math.min(top(i),top(i+1))-100)
  const span = Math.max(86,word.length*11+36)
  const width = complete ? span+24 : span+68
  const badge = `<g class="sort-caption"><rect x="${-width/2}" y="-19" width="${width}" height="38" rx="19"/>
    <text x="${complete ? 12 : -34}" y="6">${word}</text>
    ${complete ? `<path d="M${16-width/2} 0l5 5 11 -11"/>` :
      `<path class="sort-divider" d="M${width/2-72} -10v20"/>
      <text class="sort-pair" x="${width/2-38}" y="6">${values[i]} ${swap?'&gt;':'&lt;'} ${values[i+1]}</text>`}</g>`
  if (complete) return `<g class="sort-badge placed" transform="translate(${x} ${y})">${badge}</g>`
  const a = top(i)-y, b = top(i+1)-y
  const arrow = (u: number, v: number) => swap ? `<path d="M${u-9} ${v-11}l9 11 9 -11"/>` :
    `<circle cx="${u}" cy="${v}" r="3"/>`
  return `<g class="sort-badge" transform="translate(${x} ${y})">
    <path d="M-38 ${a} C-38 16 38 16 38 ${b}" ${swap?'':'stroke-dasharray="6 6"'}/>
    ${arrow(-38,a)}${arrow(38,b)}${badge}
  </g>`
}

const platform = `
  <defs>
    <pattern id="sort-grid" width="74" height="18.5" patternUnits="userSpaceOnUse">
      <path d="M0 9.25 37 0 74 9.25 37 18.5Z" stroke="currentColor" fill="none"/>
    </pattern>
    <pattern id="sort-hatch" width="5" height="5" patternUnits="userSpaceOnUse">
      <path d="M-1 1 1 -1M0 5 5 0M4 6 6 4" stroke="#19235b" stroke-width=".9" opacity=".61"/>
    </pattern>
    <radialGradient id="sort-fade">
      <stop offset=".3" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
    </radialGradient>
    <mask id="sort-soft"><ellipse cx="320" cy="189" rx="357" ry="213" fill="url(#sort-fade)"/></mask>
  </defs>
  <rect width="640" height="378" fill="url(#sort-grid)" class="sort-paper" mask="url(#sort-soft)"/>
  <path class="sort-shadow" d="M23 346 551 214 623 232 95 364Z"/>
  <g class="sort-ink">
    <g class="sort-deck">
      <path class="sort-side" d="M20 323 92 341v15L20 338Z"/>
      <path fill="url(#sort-hatch)" d="M20 323 92 341v15L20 338Z"/>
      <path class="sort-face" d="M92 341 620 209v15L92 356Z"/>
      <path class="sort-top" d="M20 323 548 191 620 209 92 341Z"/>
    </g>
`


// Only trusted numeric data from bubbleTrace is interpolated into the SVG.
export function sortScene(step: number, from: number) {
  const frame = trace[step]
  const previous = trace[from]
  const {i, values, swap} = frame
  const action = i === -1 ? 'Sorted' : swap ? 'Swap' : 'Keep'
  const cue = i === -1 ? action : action + ' ' + values[i] + ' and ' + values[i+1]
  const label = `Step ${step+1} of ${trace.length}. ${values.join(', ')}. ${cue}.`
  const moving = values.some((value,k) => value !== previous.values[k])
  const pieces = values.map((value,k) => block(value,k,frame,previous)).reverse().join('')
  return {
    label,
    svg: platform + `<g class="sort-pieces${moving ? ' exchanging' : ''}">` +
      markers(frame) + pieces + callout(frame,action) + '</g></g>',
  }
}
