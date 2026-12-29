// Draws the round pattern behind the key figures and writes it to src/components/curlPattern.ts.
// Change SEED for a new random arrangement, then run: node scripts/draw-curl-pattern.mjs
import { writeFileSync } from 'node:fs'

const SEED = Number(process.argv[2] ?? 23)
const WIDTH = 960
const HEIGHT = 420
const RADII = [74, 58, 45, 34, 24, 15]
const TRIES_PER_SIZE = 6000
const MOTIFS = ['curl', 'crescent', 'curl', 'leaf', 'curl', 'rings', 'triangle', 'curl', 'leaf', 'crescent', 'curl', 'diamond']

let state = SEED
const random = () => {
  state = (state * 1664525 + 1013904223) % 4294967296
  return state / 4294967296
}
const round = (value) => Number(value.toFixed(1))
const wrap = (distance, size) => Math.min(Math.abs(distance), size - Math.abs(distance))
const clearance = (x, y, others) =>
  Math.min(Infinity, ...others.map((o) => Math.hypot(wrap(x - o.x, WIDTH), wrap(y - o.y, HEIGHT)) - o.r))

/** Fills the tile with circles, largest first. Each settles against its neighbours, and the tile repeats without a seam. */
function packCircles() {
  const circles = []
  RADII.forEach((size, index) => {
    const smallest = RADII[index + 1] ?? size * 0.8
    let limit = index === 0 ? 6 : Infinity
    for (let attempt = 0; attempt < TRIES_PER_SIZE && limit > 0; attempt += 1) {
      const x = random() * WIDTH
      const y = random() * HEIGHT
      const r = Math.min(size, clearance(x, y, circles))
      if (r > (index === 0 ? size - 1 : smallest + (size - smallest) * 0.6)) {
        circles.push({ x, y, r })
        limit -= 1
      }
    }
  })
  return circles
}

const circle = (x, y, r) => `M${round(x - r)} ${round(y)}a${round(r)} ${round(r)} 0 1 0 ${round(2 * r)} 0a${round(r)} ${round(r)} 0 1 0 ${round(-2 * r)} 0`
const polygon = (x, y, r, sides, angle) =>
  `M${Array.from({ length: sides }, (_, i) => {
    const turn = angle + (i * 2 * Math.PI) / sides
    return `${round(x + r * Math.cos(turn))} ${round(y + r * Math.sin(turn))}`
  }).join('L')}Z`

/** An unfurling frond: half circles that tighten towards a small bulb. */
function curl(x, y, r, angle) {
  const sweep = random() > 0.5 ? 1 : 0
  let [px, py, reach, direction] = [x + r * Math.cos(angle), y + r * Math.sin(angle), r * 0.8, angle + Math.PI]
  let path = `M${round(px)} ${round(py)}`
  while (reach > r * 0.3) {
    px += 2 * reach * Math.cos(direction)
    py += 2 * reach * Math.sin(direction)
    path += `A${round(reach)} ${round(reach)} 0 0 ${sweep} ${round(px)} ${round(py)}`
    direction += Math.PI
    reach -= r * 0.22
  }
  // The bulb sits on the end of the line, curling the same way.
  return path + circle(px + r * 0.17 * Math.cos(direction), py + r * 0.17 * Math.sin(direction), r * 0.17)
}

/** Two arcs that meet at the rim, with a vein between them. */
function leaf(x, y, r, angle) {
  const [dx, dy] = [r * Math.cos(angle), r * Math.sin(angle)]
  const bend = round(r * 1.2)
  return `M${round(x + dx)} ${round(y + dy)}A${bend} ${bend} 0 0 1 ${round(x - dx)} ${round(y - dy)}A${bend} ${bend} 0 0 1 ${round(x + dx)} ${round(y + dy)}M${round(x + dx * 0.55)} ${round(y + dy * 0.55)}L${round(x - dx * 0.55)} ${round(y - dy * 0.55)}`
}

function drawMotif({ x, y, r }, motif) {
  const angle = random() * 2 * Math.PI
  const outline = circle(x, y, r)
  if (r < 20) return outline
  if (motif === 'curl') return outline + curl(x, y, r, angle)
  if (motif === 'leaf') return outline + leaf(x, y, r, angle)
  if (motif === 'rings') return outline + circle(x, y, r * 0.62) + circle(x, y, r * 0.24)
  if (motif === 'triangle') return outline + polygon(x, y, r * 0.66, 3, angle) + (r > 34 ? polygon(x, y, r * 0.26, 3, angle) : '')
  if (motif === 'diamond') return outline + polygon(x, y, r * 0.66, 4, angle) + (r > 34 ? circle(x, y, r * 0.2) : '')
  return outline + [0.72, 0.42].map((share) => circle(x + r * (1 - share) * Math.cos(angle), y + r * (1 - share) * Math.sin(angle), r * share)).join('')
}

const path = packCircles().map(({ x, y, r }, index) => {
  const before = state
  // Shapes that cross an edge are drawn again on the opposite side.
  return [-WIDTH, 0, WIDTH].flatMap((dx) => [-HEIGHT, 0, HEIGHT].map((dy) => {
    state = before
    const shape = drawMotif({ x: x + dx, y: y + dy, r }, MOTIFS[index % MOTIFS.length])
    const visible = x + dx + r > -4 && x + dx - r < WIDTH + 4 && y + dy + r > -4 && y + dy - r < HEIGHT + 4
    return visible ? shape : ''
  })).join('')
}).join('')

writeFileSync('src/components/curlPattern.ts', `// Drawn by scripts/draw-curl-pattern.mjs. Edit that file, not this one.
export const CURL_PATTERN = {
  width: ${WIDTH},
  height: ${HEIGHT},
  path: '${path}',
} as const
`)
console.log(`${path.length} characters`)
