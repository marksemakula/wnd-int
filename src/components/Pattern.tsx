import { useId } from 'react'
import { CURL_PATTERN } from './curlPattern'

interface PatternProps {
  readonly motif: 'diamond' | 'weave' | 'curl'
  readonly tone: 'light' | 'blue' | 'grey'
}

const MOTIFS = {
  diamond: { width: 112, height: 112, turn: 0, path: 'M56 0L112 56L56 112L0 56Z M56 22L90 56L56 90L22 56Z M56 44L68 56L56 68L44 56Z M0 34L34 0 M78 0L112 34 M0 78L34 112 M78 112L112 78 M0 12L12 0 M100 0L112 12 M0 100L12 112 M100 112L112 100' },
  // Parquet blocks whose lines meet end to edge, turned 45 degrees to read as interlocking bands.
  weave: { width: 128, height: 128, turn: 45, path: 'M0 0H64 M0 16H64 M0 32H64 M0 48H64 M64 64H128 M64 80H128 M64 96H128 M64 112H128 M64 0V64 M80 0V64 M96 0V64 M112 0V64 M0 64V128 M16 64V128 M32 64V128 M48 64V128 M0 128H64 M128 0V64' },
  // Solid round shapes of random sizes. The path is the thin light gap between and inside them.
  curl: { ...CURL_PATTERN, turn: 0 },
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
