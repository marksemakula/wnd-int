import { useId } from 'react'

interface PatternProps {
  readonly motif: 'diamond' | 'weave' | 'carved'
  readonly tone: 'light' | 'blue' | 'grey'
}

const MOTIFS = {
  diamond: { width: 112, height: 112, turn: 0, path: 'M56 0L112 56L56 112L0 56Z M56 22L90 56L56 90L22 56Z M56 44L68 56L56 68L44 56Z M0 34L34 0 M78 0L112 34 M0 78L34 112 M78 112L112 78 M0 12L12 0 M100 0L112 12 M0 100L12 112 M100 112L112 100' },
  // Parquet blocks whose lines meet end to edge, turned 45 degrees to read as interlocking bands.
  weave: { width: 128, height: 128, turn: 45, path: 'M0 0H64 M0 16H64 M0 32H64 M0 48H64 M64 64H128 M64 80H128 M64 96H128 M64 112H128 M64 0V64 M80 0V64 M96 0V64 M112 0V64 M0 64V128 M16 64V128 M32 64V128 M48 64V128 M0 128H64 M128 0V64' },
  // Tilted columns of solid blocks: triangles, chevrons, diamonds and slotted bars, with some pieces rounded. The path is the thin light gap between them.
  carved: { width: 340, height: 480, turn: -16, path: 'M0 0V480 M110 0V480 M170 0V480 M280 0V480 M340 0V480 M0 0L110 60L0 120L110 180L0 240L110 300L0 360L110 420L0 480 M22 36L66 60L22 84Z M19 180a19 19 0 1 0 38 0a19 19 0 1 0 -38 0M33 180a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M22 276L66 300L22 324Z M22 396L66 420L22 444Z M88 -24L44 0L88 24Z M88 96L44 120L88 144Z M53 240a19 19 0 1 0 38 0a19 19 0 1 0 -38 0M67 240a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M88 336L44 360L88 384Z M88 456L44 480L88 504Z M110 -30L140 -8L170 -30 M110 0L140 22L170 0 M110 30L140 52L170 30 M110 60L140 82L170 60 M110 90L140 112L170 90 M110 120L140 142L170 120 M110 150L140 172L170 150 M110 180L140 202L170 180 M110 210A34 34 0 0 0 170 210 M110 240A34 34 0 0 0 170 240 M110 270A34 34 0 0 0 170 270 M110 300A34 34 0 0 0 170 300 M110 330A34 34 0 0 0 170 330 M110 360L140 382L170 360 M110 390L140 412L170 390 M110 420L140 442L170 420 M110 450L140 472L170 450 M170 40L225 0L280 40L225 80Z M203 40L225 24L247 40L225 56Z M185 120a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M202 120a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M218 120a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M185 200a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M205 206a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M225 211a11 11 0 1 0 22 0a11 11 0 1 0 -22 0 M170 280L225 240L280 280L225 320Z M203 280L225 264L247 280L225 296Z M185 360a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M202 360a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M218 360a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M170 440L225 400L280 440L225 480Z M203 440L225 424L247 440L225 456Z M280 0H340 M280 48H340 M280 96H340 M280 144H340 M280 192H340 M280 240H340 M280 288H340 M280 336H340 M280 384H340 M280 432H340 M280 480H340 M300 13V35 M320 13V35 M300 61V83 M320 61V83 M298 120a12 12 0 1 0 24 0a12 12 0 1 0 -24 0 M300 157V179 M320 157V179 M292 216a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M316 216a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M300 253V275 M320 253V275 M300 301V323 M320 301V323 M298 360a12 12 0 1 0 24 0a12 12 0 1 0 -24 0 M300 397V419 M320 397V419 M300 445V467 M320 445V467' },
} as const

const STROKES = {
  light: { colour: '#FFFFFF', width: 2, ground: 'none' },
  blue: { colour: '#0183F3', width: 1.5, ground: 'none' },
  grey: { colour: '#F6F6F6', width: 5, ground: '#DEDEDE' },
} as const

/** Faint line pattern laid evenly behind a section's content. */
export function Pattern({ motif, tone }: PatternProps) {
  const id = useId()
  const { width, height, turn, path } = MOTIFS[motif]

  return (
    <svg aria-hidden="true" className={`pattern pattern-${tone}`} width="100%" height="100%">
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" patternTransform={`rotate(${turn})`}>
          <rect width={width} height={height} fill={STROKES[tone].ground} />
          <path d={path} fill="none" stroke={STROKES[tone].colour} strokeWidth={STROKES[tone].width} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
