import { TwoTone } from './TwoTone'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Screen, type ScreenId } from './Screen'

type Props = {
  /** Link back to the parent page. */
  parent?: { to: string; label: string }
  title: string
  text: string
  /** Second action beside "Book a Demo". */
  more?: { to: string; label: string }
  screen?: ScreenId
  /** `split` puts the screen beside the text, `center` puts it below. */
  layout?: 'split' | 'center'
  /** Leave out the buttons, for reading pages. */
  plain?: boolean
  children?: ReactNode
}

export function Hero({ parent, title, text, more, screen, layout = 'split', plain, children }: Props) {
  const split = layout === 'split' && (screen || children)
  return (
    <section className={split ? 'kp-hero is-split' : 'kp-hero is-center'}>
      <div className="kf-wrap kp-hero-in">
        <div className="kp-hero-copy">
          {parent ? (
            <Link className="kp-parent" to={parent.to}>
              {parent.label}
            </Link>
          ) : null}
          <h1><TwoTone>{title}</TwoTone></h1>
          <p>{text}</p>
          {plain ? null : (
            <div className="kp-actions">
              <Link className="kf-btn kf-btn-main" to="/contact">
                Book a Demo
              </Link>
              {more ? (
                <Link className="kf-btn kf-btn-edge" to={more.to}>
                  {more.label}
                </Link>
              ) : null}
            </div>
          )}
        </div>
        {screen ? (
          <div className="kp-hero-screen">
            <Screen id={screen} priority />
            <p className="kp-note">Simplified KingFisher screens with sample data.</p>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
