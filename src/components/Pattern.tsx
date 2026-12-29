import { useId } from 'react'

interface PatternProps {
  readonly motif: 'diamond' | 'weave' | 'blocks'
  readonly tone: 'light' | 'blue' | 'bold-blue' | 'bold-light'
}

const MOTIFS = {
  diamond: { width: 112, height: 112, turn: 0, path: 'M56 0L112 56L56 112L0 56Z M56 22L90 56L56 90L22 56Z M56 44L68 56L56 68L44 56Z M0 34L34 0 M78 0L112 34 M0 78L34 112 M78 112L112 78 M0 12L12 0 M100 0L112 12 M0 100L12 112 M100 112L112 100' },
  // Parquet blocks whose lines meet end to edge, turned 45 degrees to read as interlocking bands.
  weave: { width: 128, height: 128, turn: 45, path: 'M0 0H64 M0 16H64 M0 32H64 M0 48H64 M64 64H128 M64 80H128 M64 96H128 M64 112H128 M64 0V64 M80 0V64 M96 0V64 M112 0V64 M0 64V128 M16 64V128 M32 64V128 M48 64V128 M0 128H64 M128 0V64' },
  // WND's own drawing: tilted columns of rising suns, sea swell, logo arches, solar panels and battery stacks.
  blocks: { width: 400, height: 480, turn: -16, path: 'M0 480H120 M190 480H310 M310 488L400 472 M 0 0 V 480 M 120 0 V 480 M 190 0 V 480 M 310 0 V 480 M 400 0 V 480 M 0 0 H 120 M 36 82 A 24 24 0 0 1 84 82 Z M 93.3 74.9 L 103.0 72.9 M 81.4 55.6 L 96.5 36.9 M 60.0 48.0 L 60.0 26.0 M 38.6 55.6 L 23.5 36.9 M 26.7 74.9 L 17.0 72.9 M 0 96 H 120 M 36 110 A 24 24 0 0 0 84 110 Z M 93.3 117.1 L 103.0 119.1 M 81.4 136.4 L 96.5 155.1 M 60.0 144.0 L 60.0 166.0 M 38.6 136.4 L 23.5 155.1 M 26.7 117.1 L 17.0 119.1 M 0 192 H 120 M 36 274 A 24 24 0 0 1 84 274 Z M 93.3 266.9 L 103.0 264.9 M 81.4 247.6 L 96.5 228.9 M 60.0 240.0 L 60.0 218.0 M 38.6 247.6 L 23.5 228.9 M 26.7 266.9 L 17.0 264.9 M 0 288 H 120 M 36 302 A 24 24 0 0 0 84 302 Z M 93.3 309.1 L 103.0 311.1 M 81.4 328.4 L 96.5 347.1 M 60.0 336.0 L 60.0 358.0 M 38.6 328.4 L 23.5 347.1 M 26.7 309.1 L 17.0 311.1 M 0 384 H 120 M 36 466 A 24 24 0 0 1 84 466 Z M 93.3 458.9 L 103.0 456.9 M 81.4 439.6 L 96.5 420.9 M 60.0 432.0 L 60.0 410.0 M 38.6 439.6 L 23.5 420.9 M 26.7 458.9 L 17.0 456.9 M 120 0 q 17.5 -15 35 0 t 35 0 M 120 24 q 17.5 -15 35 0 t 35 0 M 120 48 q 17.5 -15 35 0 t 35 0 M 120 72 q 17.5 -15 35 0 t 35 0 M 120 96 q 17.5 -15 35 0 t 35 0 M 120 120 q 17.5 -15 35 0 t 35 0 M 120 144 q 17.5 -15 35 0 t 35 0 M 120 168 q 17.5 -15 35 0 t 35 0 M 120 192 q 17.5 -15 35 0 t 35 0 M 120 216 q 17.5 -15 35 0 t 35 0 M 120 240 q 17.5 -15 35 0 t 35 0 M 120 264 q 17.5 -15 35 0 t 35 0 M 120 288 q 17.5 -15 35 0 t 35 0 M 120 312 q 17.5 -15 35 0 t 35 0 M 120 336 q 17.5 -15 35 0 t 35 0 M 120 360 q 17.5 -15 35 0 t 35 0 M 120 384 q 17.5 -15 35 0 t 35 0 M 120 408 q 17.5 -15 35 0 t 35 0 M 120 432 q 17.5 -15 35 0 t 35 0 M 120 456 q 17.5 -15 35 0 t 35 0 M 190 0 H 310 M 210 80 V 52 A 40 40 0 0 1 290 52 V 80 M 235 80 V 55 A 15 15 0 0 1 265 55 V 80 M 190 80 H 310 M 210 80 V 108 A 40 40 0 0 0 290 108 V 80 M 235 80 V 105 A 15 15 0 0 0 265 105 V 80 M 190 160 H 310 M 210 240 V 212 A 40 40 0 0 1 290 212 V 240 M 235 240 V 215 A 15 15 0 0 1 265 215 V 240 M 190 240 H 310 M 210 240 V 268 A 40 40 0 0 0 290 268 V 240 M 235 240 V 265 A 15 15 0 0 0 265 265 V 240 M 190 320 H 310 M 210 400 V 372 A 40 40 0 0 1 290 372 V 400 M 235 400 V 375 A 15 15 0 0 1 265 375 V 400 M 190 400 H 310 M 210 400 V 428 A 40 40 0 0 0 290 428 V 400 M 235 400 V 425 A 15 15 0 0 0 265 425 V 400 M 310 8 L 400 -8 M 310 40 L 400 24 M 310 72 L 400 56 M 310 104 L 400 88 M 355 0 V 96 M 326 112 H 384 M 326 127 H 384 M 326 142 H 384 M 310 168 L 400 152 M 310 200 L 400 184 M 310 232 L 400 216 M 310 264 L 400 248 M 355 160 V 256 M 326 272 H 384 M 326 287 H 384 M 326 302 H 384 M 310 328 L 400 312 M 310 360 L 400 344 M 310 392 L 400 376 M 310 424 L 400 408 M 355 320 V 416 M 326 432 H 384 M 326 447 H 384 M 326 462 H 384' },
} as const

const STROKES = {
  light: { colour: '#FFFFFF', width: 2 },
  blue: { colour: '#0183F3', width: 1.5 },
  'bold-blue': { colour: '#0183F3', width: 4 },
  'bold-light': { colour: '#FFFFFF', width: 4 },
} as const

/** Faint line pattern laid evenly behind a section's content. */
export function Pattern({ motif, tone }: PatternProps) {
  const id = useId()
  const { width, height, turn, path } = MOTIFS[motif]

  return (
    <svg aria-hidden="true" className={`pattern pattern-${tone}`} width="100%" height="100%">
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" patternTransform={`rotate(${turn})`}>
          <path d={path} fill="none" stroke={STROKES[tone].colour} strokeWidth={STROKES[tone].width} strokeLinecap="round" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
