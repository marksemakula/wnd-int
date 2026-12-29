import { Link } from 'react-router'
import inzoziLogo from '../assets/inzozi-logo-white.png'
import appleIcon from '../assets/store-apple.svg'
import googlePlayIcon from '../assets/store-googleplay.svg'
import { DISPATCH_LOCATION, FOOTER_CONTACTS } from '../content/contact'
import { APP_STORES, COMPANY_NAME, CONTACT_PATH, DEVELOPER, NAV_ITEMS } from '../content/site'
import { FooterIcon } from './FooterIcon'
import { Logo } from './Logo'
import { Pattern } from './Pattern'
import { StoreBadge } from './StoreBadge'
import { WeaveStrip } from './WeaveStrip'

const QUICK_LINKS = [{ label: 'Home', path: '/' }, ...NAV_ITEMS, { label: 'Contact', path: CONTACT_PATH }]

export function Footer() {
  return (
    <footer className="site-footer patterned">
      <Pattern motif="blocks" tone="bold-light" />
      <WeaveStrip />
      <div className="wrap footer-columns">
        <div>
          <Logo tone="white" />
          <p className="footer-name">{COMPANY_NAME}</p>
          <p className="footer-text">Factory-direct solar modules and battery storage for East Africa, the Pacific, Australia and New Zealand. Supplied by WND International.</p>
        </div>

        <div>
          <h2 className="footer-heading">Quick links</h2>
          <nav aria-label="Footer" className="footer-nav">
            {QUICK_LINKS.map(({ label, path }) => (
              <Link key={path} to={path} className="footer-link">{label}</Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="footer-heading">Contact information</h2>
          {FOOTER_CONTACTS.map(({ role, email }) => (
            <div key={email} className="footer-contact">
              <FooterIcon name="mail" />
              <div className="footer-detail">
                <span className="footer-role">{role}</span>
                <a href={`mailto:${email}`} className="footer-link">{email}</a>
              </div>
            </div>
          ))}
          <div className="footer-contact">
            <FooterIcon name="place" />
            <div className="footer-detail">
              <span className="footer-role">{DISPATCH_LOCATION.place}</span>
              {DISPATCH_LOCATION.detail}
            </div>
          </div>
        </div>

        <div>
          <h2 className="footer-heading">Get the app</h2>
          <p className="footer-text">Reach WNDU International from your mobile device.</p>
          <StoreBadge icon={appleIcon} store={APP_STORES.apple} />
          <StoreBadge icon={googlePlayIcon} store={APP_STORES.google} />
        </div>
      </div>

      <div className="wrap footer-base">
        <div className="footer-base-row">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span>
          <span>Specifications are summaries. Full datasheets and warranty terms apply.</span>
          <a href={DEVELOPER.url} className="footer-credit" target="_blank" rel="noopener">
            <span>Powered by</span>
            <img src={inzoziLogo} alt={DEVELOPER.name} className="footer-credit-logo" width="38" height="56" />
          </a>
        </div>
      </div>
    </footer>
  )
}
