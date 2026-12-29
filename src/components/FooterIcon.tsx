interface FooterIconProps {
  readonly name: 'mail' | 'place'
}

function MailShape() {
  return (
    <>
      <path d="M3 7H29V25H3Z" fill="var(--sky)" />
      <path d="M3 7L16 18L29 7" fill="none" />
    </>
  )
}

function PlaceShape() {
  return (
    <>
      <path d="M9.5 24.5H22.5L28 30.5H4Z" fill="#FFFFFF" />
      <path d="M16 27.5C16 27.5 7 15.5 7 10.2A9 9 0 0 1 25 10.2C25 15.5 16 27.5 16 27.5Z" fill="var(--sky)" />
      <circle cx="16" cy="10.2" r="3.6" fill="#FFFFFF" />
    </>
  )
}

export function FooterIcon({ name }: FooterIconProps) {
  return (
    <svg aria-hidden="true" className="footer-icon" width="30" height="30" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      {name === 'mail' ? <MailShape /> : <PlaceShape />}
    </svg>
  )
}
