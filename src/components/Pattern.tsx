import { useId } from 'react'

interface PatternProps {
  readonly motif: 'diamond' | 'weave' | 'carved'
  readonly tone: 'light' | 'blue' | 'grey'
}

const MOTIFS = {
  diamond: { width: 112, height: 112, turn: 0, path: 'M56 0L112 56L56 112L0 56Z M56 22L90 56L56 90L22 56Z M56 44L68 56L56 68L44 56Z M0 34L34 0 M78 0L112 34 M0 78L34 112 M78 112L112 78 M0 12L12 0 M100 0L112 12 M0 100L12 112 M100 112L112 100' },
  // Parquet blocks whose lines meet end to edge, turned 45 degrees to read as interlocking bands.
  weave: { width: 128, height: 128, turn: 45, path: 'M0 0H64 M0 16H64 M0 32H64 M0 48H64 M64 64H128 M64 80H128 M64 96H128 M64 112H128 M64 0V64 M80 0V64 M96 0V64 M112 0V64 M0 64V128 M16 64V128 M32 64V128 M48 64V128 M0 128H64 M128 0V64' },
  // Tilted columns of nested triangles, rings, diamonds and a notched spine: an original drawing with a Pacific feel.
  carved: { width: 340, height: 240, turn: -16, path: 'M5 8H105L55 108Z M31 24H79L55 72Z M47 33H63L55 49Z M5 232H105L55 132Z M31 216H79L55 168Z M47 207H63L55 191Z M113 52A22 22 0 1 0 157 52A22 22 0 1 0 113 52Z M127 52A8 8 0 1 0 143 52A8 8 0 1 0 127 52Z M133 14A2 2 0 1 0 137 14A2 2 0 1 0 133 14Z M120 92A2 2 0 1 0 124 92A2 2 0 1 0 120 92Z M146 92A2 2 0 1 0 150 92A2 2 0 1 0 146 92Z M116 138L135 119L154 138 M116 158L135 139L154 158 M116 192L135 211L154 192 M116 212L135 231L154 212 M133 175A2 2 0 1 0 137 175A2 2 0 1 0 133 175Z M215 8L254 56L215 104L176 56Z M215 33L234 56L215 79L196 56Z M212 56A3 3 0 1 0 218 56A3 3 0 1 0 212 56Z M180 128V152H204 M250 128V152H226 M178 208L196 184L215 208L234 184L252 208 M213 130A2 2 0 1 0 217 130A2 2 0 1 0 213 130Z M194 222A2 2 0 1 0 198 222A2 2 0 1 0 194 222Z M232 222A2 2 0 1 0 236 222A2 2 0 1 0 232 222Z M300 0V240 M284 20H316 M284 60H316 M284 100H316 M284 140H316 M284 180H316 M284 220H316 M282 40A2 2 0 1 0 286 40A2 2 0 1 0 282 40Z M314 40A2 2 0 1 0 318 40A2 2 0 1 0 314 40Z M282 120A2 2 0 1 0 286 120A2 2 0 1 0 282 120Z M314 120A2 2 0 1 0 318 120A2 2 0 1 0 314 120Z M282 200A2 2 0 1 0 286 200A2 2 0 1 0 282 200Z M314 200A2 2 0 1 0 318 200A2 2 0 1 0 314 200Z' },
} as const

const STROKES = {
  light: { colour: '#FFFFFF', width: 2 },
  blue: { colour: '#0183F3', width: 1.5 },
  grey: { colour: '#000000', width: 4 },
} as const

/** Faint line pattern laid evenly behind a section's content. */
export function Pattern({ motif, tone }: PatternProps) {
  const id = useId()
  const { width, height, turn, path } = MOTIFS[motif]

  return (
    <svg aria-hidden="true" className={`pattern pattern-${tone}`} width="100%" height="100%">
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" patternTransform={`rotate(${turn})`}>
          <path d={path} fill="none" stroke={STROKES[tone].colour} strokeWidth={STROKES[tone].width} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
