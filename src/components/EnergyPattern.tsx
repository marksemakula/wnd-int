import { useId } from 'react'

const TILE_WIDTH = 760
const TILE_HEIGHT = 380

/** Each drawing sits around 0,0. Solid parts use the shape colour; "cut" lines use the background colour. */
const drawings = (cut: string) => ({
  sunrise: (
    <>
      <path d="M-25 19Q-23 -8 1 -8Q24 -8 25 18Z" />
      <path d="M-42 13L-33 11M-35 -10L-27 -4M-17 -25L-13 -16M8 -28L6 -18M29 -17L23 -10M42 6L34 9M-41 28Q0 31 42 27" fill="none" stroke="currentColor" strokeWidth="7" />
    </>
  ),
  waves: <path d="M-46 -18Q-35 -31 -23 -19T0 -19T23 -20T46 -19M-45 2Q-34 -11 -22 1T1 1T24 0T46 1M-46 22Q-35 9 -23 21T0 21T23 20T45 21" fill="none" stroke="currentColor" strokeWidth="9" />,
  panel: (
    <>
      <path d="M-27 -26L46 -28L29 25L-45 27Z" />
      <path d="M-36 1L37 -1M-3 -27L-20 26M22 -28L4 26" fill="none" stroke={cut} strokeWidth="5" />
    </>
  ),
  arch: (
    <>
      <path d="M-34 30L-34 -2Q-33 -35 1 -35Q34 -34 34 0L33 30Z" />
      <path d="M-17 32L-17 0Q-16 -17 1 -18Q17 -17 17 1L16 32" fill="none" stroke={cut} strokeWidth="6" />
    </>
  ),
  link: (
    <>
      <path d="M-44 22L-44 0Q-43 -23 -21 -23Q0 -22 0 0Q1 22 22 23Q43 22 44 0L44 -22" fill="none" stroke="currentColor" strokeWidth="15" />
      <path d="M-21 8L-21 20M22 -20L22 -8" fill="none" stroke="currentColor" strokeWidth="11" />
    </>
  ),
  battery: (
    <>
      <path d="M-24 -26L-9 -27L-8 -35L10 -35L10 -27L25 -26L24 34L-25 33Z" />
      <path d="M-26 -10L26 -11M-26 5L26 4M-26 19L26 19" fill="none" stroke={cut} strokeWidth="5" />
    </>
  ),
  leaf: (
    <>
      <path d="M-41 25Q-42 -26 41 -27Q38 26 -20 25Q-30 26 -41 25Z" />
      <path d="M-40 25Q-6 -4 27 -16M-13 5L-15 -14M4 -5L5 -21M-10 6L11 13M7 -5L25 1" fill="none" stroke={cut} strokeWidth="5" />
    </>
  ),
  island: (
    <>
      <path d="M-46 14Q-36 -17 -15 -18Q0 -17 6 -4Q15 -31 27 -30Q41 -27 46 13Z" />
      <path d="M7 -5Q10 5 9 15M-18 15Q-17 0 -8 -4" fill="none" stroke={cut} strokeWidth="5" />
      <path d="M-40 28Q-26 21 -13 28T14 28T41 27" fill="none" stroke="currentColor" strokeWidth="7" />
    </>
  ),
  bolt: <path d="M9 -37L-24 6L-3 7L-11 37L24 -8L3 -8Z" />,
})

type Drawing = keyof ReturnType<typeof drawings>

/** Drawing, position, turn in degrees and scale. Hand-placed so the rows never line up. */
const PLACEMENTS: readonly (readonly [Drawing, number, number, number, number])[] = [
  ['sunrise', 62, 58, -8, 1.08], ['battery', 158, 74, 12, 0.92], ['waves', 258, 50, -10, 1], ['leaf', 362, 84, 6, 1], ['panel', 468, 54, -4, 1.02], ['arch', 566, 88, 9, 0.98], ['island', 676, 62, -5, 1.05],
  ['link', 112, 172, -14, 0.98], ['panel', 226, 156, 14, 0.94], ['sunrise', 332, 192, 10, 0.95], ['bolt', 420, 162, 8, 0.98], ['waves', 516, 194, 12, 0.98], ['battery', 622, 184, -10, 0.92], ['leaf', 716, 164, -28, 0.9],
  ['island', 50, 276, 6, 0.98], ['arch', 158, 284, -10, 0.95], ['leaf', 256, 262, -46, 0.96], ['link', 364, 296, 10, 0.98], ['panel', 474, 292, -16, 0.98], ['sunrise', 580, 290, -4, 1.02], ['waves', 688, 278, -12, 0.95],
]

/** Short strokes and dots that fill the larger spaces. */
const FILLERS = 'M106 22L116 34M210 104L198 112M308 32L313 44M312 128L324 122M414 26L421 38M522 24L526 37M620 124L632 119M735 26L729 37M28 122L38 130M170 218L182 214M284 222L276 232M382 236L394 231M468 236L474 247M562 240L573 234M655 234L663 244M744 222L738 234M104 330L110 342M206 344L218 340M300 344L310 351M420 346L427 335M526 346L538 341M632 340L640 351M735 330L744 338M12 346L23 341M8 200L12 212'

const SHAPE_COLOUR = '#CDE6FF'
const BACKGROUND = '#F4FAFF'
const SHAPES = drawings(BACKGROUND)

/** Open drawings of what WND supplies and where: sun, sea, islands, panels, batteries and the arches of the logo. */
export function EnergyPattern() {
  const id = useId()

  return (
    <svg aria-hidden="true" className="pattern" width="100%" height="100%" style={{ color: SHAPE_COLOUR }}>
      <defs>
        <pattern id={id} width={TILE_WIDTH} height={TILE_HEIGHT} patternUnits="userSpaceOnUse">
          <rect width={TILE_WIDTH} height={TILE_HEIGHT} fill={BACKGROUND} />
          <g fill="currentColor" strokeLinecap="round" strokeLinejoin="round">
            {PLACEMENTS.map(([name, x, y, turn, scale]) => (
              <g key={`${name}-${x}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>{SHAPES[name]}</g>
            ))}
            <path d={FILLERS} fill="none" stroke="currentColor" strokeWidth="7" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
