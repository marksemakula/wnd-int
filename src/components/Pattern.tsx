import { useId } from 'react'

interface PatternProps {
  readonly motif: 'diamond' | 'weave' | 'carved'
  readonly tone: 'light' | 'blue' | 'grey'
}

const MOTIFS = {
  diamond: { width: 112, height: 112, turn: 0, path: 'M56 0L112 56L56 112L0 56Z M56 22L90 56L56 90L22 56Z M56 44L68 56L56 68L44 56Z M0 34L34 0 M78 0L112 34 M0 78L34 112 M78 112L112 78 M0 12L12 0 M100 0L112 12 M0 100L12 112 M100 112L112 100' },
  // Parquet blocks whose lines meet end to edge, turned 45 degrees to read as interlocking bands.
  weave: { width: 128, height: 128, turn: 45, path: 'M0 0H64 M0 16H64 M0 32H64 M0 48H64 M64 64H128 M64 80H128 M64 96H128 M64 112H128 M64 0V64 M80 0V64 M96 0V64 M112 0V64 M0 64V128 M16 64V128 M32 64V128 M48 64V128 M0 128H64 M128 0V64' },
  // Tilted columns of solid blocks (triangles, chevrons, diamonds, slotted bars). The path is the thin light gap between them.
  carved: { width: 340, height: 240, turn: -16, path: 'M0 0V240 M110 0V240 M170 0V240 M280 0V240 M340 0V240 M0 0L110 60L0 120L110 180L0 240 M22 36L66 60L22 84Z M22 156L66 180L22 204Z M88 -24L44 0L88 24Z M88 96L44 120L88 144Z M88 216L44 240L88 264Z M110 -30L140 -8L170 -30 M110 0L140 22L170 0 M110 30L140 52L170 30 M110 60L140 82L170 60 M110 90L140 112L170 90 M110 120L140 142L170 120 M110 150L140 172L170 150 M110 180L140 202L170 180 M110 210L140 232L170 210 M170 40L225 0L280 40L225 80Z M203 40L225 24L247 40L225 56Z M170 120L225 80L280 120L225 160Z M203 120L225 104L247 120L225 136Z M170 200L225 160L280 200L225 240Z M203 200L225 184L247 200L225 216Z M280 0H340 M280 48H340 M280 96H340 M280 144H340 M280 192H340 M280 240H340 M300 13V35 M320 13V35 M300 61V83 M320 61V83 M300 109V131 M320 109V131 M300 157V179 M320 157V179 M300 205V227 M320 205V227' },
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
