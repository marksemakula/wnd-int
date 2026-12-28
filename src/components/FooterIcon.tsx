const ICON_PATHS = {
  mail: 'M2 4H18V16H2Z M2 4L10 11L18 4',
  place: 'M10 19L4 10V2H16V10Z M8 6H12V10H8Z',
} as const

interface FooterIconProps {
  readonly name: keyof typeof ICON_PATHS
}

export function FooterIcon({ name }: FooterIconProps) {
  return (
    <svg aria-hidden="true" className="footer-icon" width="20" height="20" viewBox="0 0 20 20">
      <path d={ICON_PATHS[name]} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
