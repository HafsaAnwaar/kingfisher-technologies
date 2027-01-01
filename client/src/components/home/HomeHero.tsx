import { Link } from 'react-router-dom'
import { HeroJob } from './HeroJob'
import './hero.css'

export function HomeHero() {
  return (
    <section className="kf-hero" aria-labelledby="hero-title">
      <div className="hero-photo" />
      <div className="kf-wrap hero-in">
        <div className="hero-copy">
          <p className="hero-kind">Move Freight. Move Business.</p>
          <h1 id="hero-title">
            <span>Freight Forwarding</span> <span>Software for</span>{' '}
            <span>
              <em className="kf-hot">Air, Sea and Land</em>
            </span>
          </h1>
          <p>
            Quote, move, track and invoice every shipment on one platform. Your team, customers and vendors work from
            the same job&nbsp;file.
          </p>
          <div className="hero-actions">
            <Link className="kf-btn kf-btn-main" to="/contact">
              Book a Demo
            </Link>
            <Link className="kf-btn kf-btn-edge" to="/platform">
              See the platform
            </Link>
          </div>
        </div>

        <HeroJob />
      </div>
    </section>
  )
}
