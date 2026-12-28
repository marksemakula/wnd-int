import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { COMPANY_NAME, CONTACT_PATH, NAV_ITEMS } from '../content/site'
import { useIsScrolled } from '../lib/useIsScrolled'
import { Logo } from './Logo'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isScrolled = useIsScrolled()
  const { pathname } = useLocation()
  const isSolid = isScrolled || isMenuOpen

  useEffect(() => setIsMenuOpen(false), [pathname])

  return (
    <header className={isSolid ? 'site-header is-solid' : 'site-header'}>
      <div className="header-bar">
        <div className="wrap site-header-row">
          <Link to="/" className="home-link" aria-label={`${COMPANY_NAME}, home`}>
            <Logo tone="both" />
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
          <nav id="main-menu" aria-label="Main" className={isMenuOpen ? 'site-nav is-open' : 'site-nav'}>
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.path} to={item.path} className="nav-link">{item.label}</NavLink>
            ))}
            <Link to={CONTACT_PATH} className="nav-action">Request a quotation</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
