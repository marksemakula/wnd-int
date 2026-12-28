import type { TextBlock } from './site'

export const KEY_FIGURES = [
  { value: '630–805 W', label: 'bifacial modules' },
  { value: '30 years', label: 'performance warranty' },
  { value: '1–2 MW', label: 'battery containers' },
  { value: 'One agreement', label: 'covering four regions' },
] as const

export const SUPPLY_RISKS: readonly TextBlock[] = [
  { title: 'Delayed or incomplete shipments', body: 'Installation teams stand idle while stock is outstanding.' },
  { title: 'Non-compliant documentation', body: 'A missing certificate can hold up the client, the funder and customs clearance.' },
  { title: 'Unsupported warranties', body: 'Thirty years of cover has little value if nobody responds in the third.' },
]

export const SERVICES: readonly TextBlock[] = [
  { title: 'Solar modules', body: 'N-type TOPCon and HJT bifacial double-glass modules, rated from 630 to 805 W.' },
  { title: 'Battery storage', body: 'Microgrid-ready NMC systems in containers, delivering 1 to 2 MW per unit.' },
  { title: 'Engineered packages', body: 'Solar, storage and electric vehicle charging, configured together for export.' },
  { title: 'Project logistics', body: 'Freight, marine cargo cover and shipping documents, managed from factory to port.' },
  { title: 'Design support', body: 'System design input and technical sales assistance for your own team.' },
]

export const PROCESS_STEPS: readonly TextBlock[] = [
  { title: 'Specify', body: 'Share your specification, volumes and programme dates.' },
  { title: 'Quote', body: 'Receive factory-direct pricing, lead time and delivery terms.' },
  { title: 'Produce', body: 'Manufacturing begins, with inspection before dispatch.' },
  { title: 'Ship', body: 'Freight travels to your regional port under marine cargo cover.' },
  { title: 'Support', body: 'Documents and warranty claims are administered on your behalf.' },
]

export const PARTNERSHIP_STAGES: readonly TextBlock[] = [
  { title: 'Project trial', body: 'A quotation against your live specification, supported by samples and datasheets.' },
  { title: 'Preferred supply agreement', body: 'Frame pricing, reserved production capacity and scheduling based on your forecast.' },
  { title: 'Joint packages', body: 'Pre-configured solar and storage kits for microgrid and diesel-replacement tenders.' },
]
