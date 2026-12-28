import type { TextBlock } from './site'

export const ASSURANCES: readonly TextBlock[] = [
  { title: 'Certified product', body: 'Modules are certified to IEC 61215 and IEC 61730 and are CEC listed. Batteries meet IEC 62619, IEC 63056, IEC 62620 and UN38.3, with UL 9540A testing.' },
  { title: 'Origin and duty', body: 'Every shipment carries a certificate of origin, and the duty position is confirmed for each destination market.' },
  { title: 'Traceable supply chain', body: 'Records are provided to support client reporting under Australia’s Modern Slavery Act 2018.' },
  { title: 'Managed warranty', body: 'Claims are lodged through WND International, giving you one accountable counterparty.' },
]

export const WARRANTY_ROWS = [
  ['TOPCon flagship modules', '15-year product warranty and 30-year performance warranty, with 87.4% of output retained'],
  ['HJT modules', '30-year linear performance warranty, with at least 90.3% of output at year 30'],
  ['Battery storage', '8,000 cycles or 10 years, with manufacturer take-back and recycling'],
] as const

export const SAFETY_FEATURES: readonly TextBlock[] = [
  { title: 'Four-stage fire protection', body: 'Protection begins with early cell alarms, moves through gas ventilation and ends with aerosol suppression.' },
  { title: 'Islanding and black start', body: 'Both containers can run independently of the grid and restart a site from a complete outage.' },
  { title: 'Coastal durability', body: 'The 40 ft liquid-cooled unit holds a C5-M anti-corrosion rating for coastal and island sites.' },
]
