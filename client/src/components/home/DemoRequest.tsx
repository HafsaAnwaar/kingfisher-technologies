import { TwoTone } from '../page/TwoTone'
import { Link } from 'react-router-dom'
import { DemoVideo } from './DemoVideo'

type Props = { title?: string; text?: string }

/** The closing band of every page: a message, a button to the contact page and the product video. */
export function DemoRequest({
  title = 'Get a demo built around your freight',
  text = 'Tell us which modes you handle and what you use today. We will show you how the same work runs in KingFisher.',
}: Props) {
  return (
    <section className="kf-end" id="demo" aria-labelledby="end-title">
      <div className="kf-wrap kf-cols kf-end-grid">
        <div className="kf-end-copy">
          <h2 id="end-title"><TwoTone>{title}</TwoTone></h2>
          <p>{text}</p>
          <Link className="kf-btn kf-btn-main" to="/contact">
            Book a Demo
          </Link>
        </div>
        <DemoVideo />
      </div>
    </section>
  )
}
