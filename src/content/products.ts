import type { TextBlock } from './site'

export const MODULE_ROWS = [
  ['TOPCon NG12-GG 650', '630–655 W', 'Smaller commercial roofs and carports'],
  ['TOPCon NG12-GG 740', '715–740 W', 'Large commercial and industrial roofs'],
  ['TOPCon NG12-GG 805 (flagship)', '780–805 W', 'Ground-mounted and utility-scale arrays'],
  ['HJT HG12-GG', '690–710 W', 'Hot, humid sites with good bifacial gain'],
] as const

export const STORAGE_ROWS = [
  ['BESS 20 ft, air-cooled', '~2.34 MWh, 1 MW', 'Peak shaving and solar firming'],
  ['BESS 40 ft, liquid-cooled', '~2.28 MWh, 1–2 MW', 'Microgrids, remote and island sites'],
] as const

export const TECHNOLOGY_CHOICES = [
  {
    name: 'TOPCon',
    reasons: [
      'The tender is decided on cost per watt',
      'The climate is temperate, as in New Zealand and southern Australia',
      'Roof or ground area is the main constraint',
    ],
  },
  {
    name: 'HJT',
    reasons: [
      'The site runs hot, as in Africa, the Pacific and northern Australia',
      'Ground-mounted bifacial gain is material',
      'You will own the asset for decades and year-30 output matters',
    ],
  },
] as const

/** Output lost with cells 25°C above test conditions. */
export const HEAT_LOSSES = [
  { label: 'HJT, −0.24% per °C', percent: 6 },
  { label: 'Typical panel, −0.30% per °C', percent: 7.5 },
] as const

export const REFERENCE_SYSTEM: readonly TextBlock[] = [
  { title: 'Daytime', body: 'Solar carries the load and charges the battery.' },
  { title: 'Evening and night', body: 'The battery carries the evening peak and overnight demand.' },
  { title: 'Reserve', body: 'Diesel remains on standby and runs only once storage is empty.' },
]
