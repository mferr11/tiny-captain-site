import { NavLink } from 'react-router-dom'
import { NAV_LINKS, steamUrl, SUPPORT_EMAIL } from '../constants'
import ExternalLink from './ExternalLink'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <span className="site-footer__logo">Tiny Captain</span>
          <nav className="site-footer__nav" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className="site-footer__link">
                {link.label}
              </NavLink>
            ))}
            <ExternalLink className="site-footer__link" href={steamUrl('footer')}>
              Wishlist on Steam
            </ExternalLink>
          </nav>
        </div>
        <div className="site-footer__bottom">
          {/* The year is baked in at build time, so it may differ from the live value. */}
          <p className="site-footer__copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} Mitchell Ferreira. All rights reserved.
          </p>
          <p className="site-footer__contact">
            Support & enquiries:{' '}
            <a className="site-footer__email" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
