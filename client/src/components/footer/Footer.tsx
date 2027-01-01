import { Link } from 'react-router-dom'
import { PLATFORM_FOOTER, SOLUTION_NAV } from '../../content/nav-config'
import { PUBLIC_CONTACT_EMAIL, PUBLIC_CONTACT_MAILTO } from '../../content/site-contact'
import { Logo } from '../navbar/Logo'
import './Footer.css'

const COLUMNS = [
  { heading: 'Platform', items: PLATFORM_FOOTER },
  { heading: 'Solutions', items: SOLUTION_NAV },
  {
    heading: 'Company',
    items: [
      { to: '/about', label: 'About Us' },
      { to: '/customers', label: 'Customers' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/careers', label: 'Careers' },
      { to: '/contact', label: 'Contact' },
      { to: '/security', label: 'Security & Privacy' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { to: '/resources', label: 'Resources hub' },
      { to: '/resources/faq', label: 'FAQ' },
      { to: '/resources/guides', label: 'Guides' },
      { to: '/features', label: 'Features' },
      { to: '/portals', label: 'Portals' },
      { to: '/platform', label: 'Platform' },
      { to: '/solutions', label: 'Solutions' },
    ],
  },
]

const LEGAL = [
  { to: '/legal/terms', label: 'Terms' },
  { to: '/legal/privacy-policy', label: 'Privacy' },
  { to: '/legal/cookie-policy', label: 'Cookies' },
  { to: '/legal/data-protection', label: 'Data Protection' },
]

// Social links are left out until the real profile addresses are supplied.
export function Footer() {
  return (
    <footer className="kf-foot">
      <div className="kf-wrap">
        <div className="kf-foot-grid">
          <div className="kf-foot-brand">
            <Logo to="/" onDark />
            <p>The freight-forwarding ERP for modern logistics teams, from quotation to invoice.</p>
            <a href={PUBLIC_CONTACT_MAILTO}>{PUBLIC_CONTACT_EMAIL}</a>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <p className="kf-foot-h">{column.heading}</p>
              <ul>
                {column.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="kf-foot-base">
          <span>© 2026 Kingfisher. All rights reserved.</span>
          <nav aria-label="Legal">
            {LEGAL.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
