import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../../app/theme-context'
import {
  FEATURE_NAV,
  PLATFORM_BUSINESS,
  PLATFORM_OPERATIONS,
  SOLUTION_NAV,
  type NavItem,
} from '../../content/nav-config'
import { MENU_ICONS } from '../../content/nav-menu-icons'
import { Logo } from './Logo'
import './Navbar.css'

const LOGIN_URL = 'https://freightnest.kingfishertec.com'

type MenuName = 'platform' | 'solutions' | 'features' | 'company'
type Entry = Omit<NavItem, 'slug'>
type Group = { heading?: string; split?: boolean; items: Entry[] }

const MENUS: Record<MenuName, { label: string; groups: Group[] }> = {
  platform: {
    label: 'Platform',
    groups: [
      { heading: 'Operations', items: PLATFORM_OPERATIONS },
      {
        heading: 'Business',
        items: [
          ...PLATFORM_BUSINESS,
          { to: '/platform', label: 'All platform modules', note: 'Browse the full stack' },
        ],
      },
    ],
  },
  solutions: {
    label: 'Solutions',
    groups: [
      {
        split: true,
        items: [
          ...SOLUTION_NAV,
          { to: '/solutions', label: 'All solutions', note: 'Find your operator profile' },
        ],
      },
    ],
  },
  features: {
    label: 'Features',
    groups: [
      { heading: 'Capabilities', items: FEATURE_NAV.slice(0, 5) },
      {
        heading: 'More',
        items: [
          ...FEATURE_NAV.slice(5),
          { to: '/portals', label: 'Customer & vendor portals', note: 'Controlled collaboration' },
          { to: '/features', label: 'All features', note: 'Capability map' },
        ],
      },
    ],
  },
  company: {
    label: 'Company',
    groups: [
      {
        heading: 'Company',
        items: [
          { to: '/about', label: 'About Us', note: 'Vision, mission, and values' },
          { to: '/customers', label: 'Customers', note: 'Operator outcomes' },
          { to: '/pricing', label: 'Pricing', note: 'Plans and packaging' },
          { to: '/careers', label: 'Careers', note: 'Join the team' },
        ],
      },
      {
        heading: 'Resources',
        items: [
          { to: '/resources', label: 'Resources hub', note: 'Guides, insights, updates' },
          { to: '/resources/faq', label: 'FAQ', note: 'Straight product answers' },
          { to: '/contact', label: 'Contact', note: 'Demo, sales, support' },
        ],
      },
    ],
  },
}

const MOBILE_LINKS = [
  { to: '/platform', label: 'Platform' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/features', label: 'Features' },
  { to: '/portals', label: 'Portals' },
  { to: '/security', label: 'Security' },
  { to: '/customers', label: 'Customers' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/resources', label: 'Resources' },
  { to: '/careers', label: 'Careers' },
]

/** Links that open a full list are set in bold. */
const STRONG = new Set(['/platform', '/solutions', '/features', '/portals'])

function MenuIcon({ to }: { to: string }) {
  const icon = MENU_ICONS[to]
  if (!icon) return null
  const { Icon, color } = icon
  return (
    <i className="kf-menu-icon" aria-hidden="true" style={{ color, background: `${color}2E`, borderColor: `${color}59` }}>
      <Icon size={14} strokeWidth={2.1} />
    </i>
  )
}

/** A floating bar on every page, as on the live site. */
export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menu, setMenu] = useState<MenuName | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const isDark = theme === 'dark'
  const anyOpen = mobileOpen || menu !== null

  function closeAll() {
    setMobileOpen(false)
    setMenu(null)
  }

  useEffect(() => {
    if (!anyOpen) return
    function onClick(event: MouseEvent) {
      // The path is fixed when the click starts, so an icon swapped by the click still counts.
      if (headerRef.current && !event.composedPath().includes(headerRef.current)) closeAll()
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      const opener = menu ? document.getElementById(`kf-open-${menu}`) : mobileButtonRef.current
      closeAll()
      opener?.focus()
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [anyOpen, menu])

  /** Called as a function, not a component, so buttons keep focus between renders. */
  function dropdown(name: MenuName): ReactNode {
    const open = menu === name
    return (
      <li key={name}>
        <button
          type="button"
          id={`kf-open-${name}`}
          className="kf-nav-link"
          aria-expanded={open}
          aria-controls={`kf-menu-${name}`}
          onClick={() => {
            setMobileOpen(false)
            setMenu(open ? null : name)
          }}
        >
          {MENUS[name].label}
          <ChevronDown size={14} aria-hidden="true" />
        </button>
        {open ? (
          <div className="kf-menu" id={`kf-menu-${name}`}>
            <div className={MENUS[name].groups[0].split ? 'kf-menu-in is-split' : 'kf-menu-in'}>
              {MENUS[name].groups.map((group, i) => (
                <div className="kf-menu-group" key={i}>
                  {group.heading ? <p>{group.heading}</p> : null}
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} onClick={closeAll}>
                          <span className={STRONG.has(item.to) ? 'is-strong' : undefined}>
                            <MenuIcon to={item.to} />
                            {item.label}
                          </span>
                          <small>{item.note}</small>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </li>
    )
  }

  return (
    <header className="kf-header" ref={headerRef}>
      <nav className="kf-nav" aria-label="Primary">
        <Logo onClick={closeAll} />
        <ul className="kf-nav-links">
          {dropdown('platform')}
          {dropdown('solutions')}
          {dropdown('features')}
          <li>
            <Link className="kf-nav-link" to="/security" onClick={closeAll}>
              Security
            </Link>
          </li>
          {dropdown('company')}
        </ul>
        <div className="kf-nav-actions">
          <button
            className="kf-nav-icon"
            type="button"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a className="kf-nav-link kf-nav-wide" href={LOGIN_URL} onClick={closeAll}>
            Login
          </a>
          <Link className="kf-nav-cta kf-nav-wide" to="/contact" onClick={closeAll}>
            Book a Demo
          </Link>
          <button
            className="kf-nav-icon kf-nav-toggle"
            type="button"
            ref={mobileButtonRef}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="kf-mobile-menu"
            onClick={() => {
              setMenu(null)
              setMobileOpen((open) => !open)
            }}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="kf-mobile" id="kf-mobile-menu">
            <ul>
              {MOBILE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={closeAll}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="kf-mobile-last">
                <a href={LOGIN_URL} onClick={closeAll}>
                  Login
                </a>
              </li>
            </ul>
            <Link className="kf-nav-cta" to="/contact" onClick={closeAll}>
              Book a Demo
            </Link>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
