export const CONTACTS = [
  { name: 'Natthanan (Natt) Trakulruangroj', role: 'Managing Director', email: 'natt@wndinternational.com' },
  { name: 'Matt Dobbs', role: 'Technical Sales Director', email: 'matt@wndinternational.com' },
  { name: 'Wayne Morgan', role: 'Business Development Director', email: 'wayne@wndinternational.com' },
] as const

/** The shorter list shown in the footer of every page. */
export const FOOTER_CONTACTS = [
  { role: 'Director East Africa', email: 'david@wndinternational.com' },
  { role: 'Business Development Director', email: 'wayne@wndinternational.com' },
] as const

export const DISPATCH_LOCATION = {
  place: 'Rayong, Thailand',
  detail: 'Eastern Economic Corridor',
} as const

/** Quotation requests go to technical sales. */
export const ENQUIRY_EMAIL = 'matt@wndinternational.com'

export const REGION_OPTIONS = ['East Africa', 'Pacific Islands', 'Australia', 'New Zealand', 'Other'] as const

export const INTEREST_OPTIONS = ['Solar modules', 'Battery storage', 'Solar and storage package', 'Datasheets only'] as const

export const QUESTIONS = [
  { question: 'What does WNDU International supply?', answer: 'N-type TOPCon and HJT bifacial double-glass solar modules from 630 to 805 W, together with 20 ft and 40 ft battery containers rated 1 to 2 MW. Products are supplied by WND International, with freight, documentation and warranty handling included.' },
  { question: 'Where do the panels and batteries ship from?', answer: 'Every product line leaves from Rayong, in Thailand’s Eastern Economic Corridor. Deliveries reach ports in East Africa, the Pacific Islands, Australia and New Zealand, so all four regions can be covered by one supply agreement.' },
  { question: 'Should I select TOPCon or HJT modules?', answer: 'TOPCon suits tenders decided on cost per watt, temperate climates and restricted roof space. HJT suits hot sites and long-term owners. With cells 25°C above test conditions, HJT loses about 6% of output, against about 7.5% for a typical panel.' },
  { question: 'What warranty applies?', answer: 'Flagship TOPCon modules carry a 15-year product warranty and a 30-year performance warranty at 87.4% of output. HJT modules carry a 30-year linear warranty at 90.3% or above. Batteries are covered for 8,000 cycles or 10 years.' },
  { question: 'Which certifications do the products hold?', answer: 'Modules hold IEC 61215 and IEC 61730 certification and CEC listing. Battery systems hold IEC 62619, IEC 63056, IEC 62620 and UN38.3, with UL 9540A testing.' },
  { question: 'Can the battery systems run an island microgrid?', answer: 'Yes. Both containers support islanding, black start and coordinated control with solar and diesel generators. The 40 ft liquid-cooled unit is also rated C5-M against corrosion.' },
  { question: 'How do I obtain a quotation?', answer: 'Submit your specification, volumes and target delivery date using the form on this page. Technical sales will reply with datasheets, factory-direct pricing and a lead time.' },
] as const
