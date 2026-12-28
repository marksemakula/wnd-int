export interface NavItem {
  readonly label: string
  readonly path: string
}

export const COMPANY_NAME = 'WNDU International'

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Products', path: '/products' },
  { label: 'Regions and projects', path: '/projects' },
  { label: 'Assurance', path: '/assurance' },
]

export const CONTACT_PATH = '/contact'

export interface TextBlock {
  readonly title: string
  readonly body: string
}

export const DEVELOPER = { name: 'Inzozi Partners', url: 'https://www.inzozi.co' } as const

interface AppStore {
  readonly prompt: string
  readonly name: string
  /** Leave empty until the app is listed. The badge then shows without a link. */
  readonly url: string
}

export const APP_STORES: Record<'apple' | 'google', AppStore> = {
  apple: { prompt: 'Download on the', name: 'App Store', url: '' },
  google: { prompt: 'Get it on', name: 'Google Play', url: '' },
}
