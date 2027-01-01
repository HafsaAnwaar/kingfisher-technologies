import { Link } from 'react-router-dom'
import logo from '../../assets/logo-on-light.webp'
import logoOnDark from '../../assets/logo-on-dark.webp'

type Props = {
  to?: string
  onClick?: () => void
  /** For places that are dark in both themes. */
  onDark?: boolean
}

/** Both versions are present so the header can swap them without a flash. */
export function Logo({ to = '/#top', onClick, onDark }: Props) {
  return (
    <Link className="kf-logo" to={to} aria-label="KingFisher Technologies home" onClick={onClick}>
      {onDark ? null : <img className="kf-logo-light" src={logo} alt="" width={368} height={145} />}
      <img
        className={onDark ? undefined : 'kf-logo-dark'}
        src={logoOnDark}
        alt=""
        fetchPriority={onDark ? undefined : 'low'}
        width={368}
        height={145}
      />
    </Link>
  )
}
