import blackLogo from '../assets/wnd-logo-black.svg'
import whiteLogo from '../assets/wnd-logo-white.svg'

interface LogoProps {
  /** `both` lets the stylesheet choose, so the header can change colour without a delay. */
  readonly tone: 'white' | 'both'
}

export function Logo({ tone }: LogoProps) {
  return (
    <>
      <img src={whiteLogo} alt="" className="brand-logo brand-logo-white" width="112" height="42" />
      {tone === 'both' && <img src={blackLogo} alt="" className="brand-logo brand-logo-black" width="112" height="42" />}
    </>
  )
}
