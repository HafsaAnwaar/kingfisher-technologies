import { TwoTone } from '../page/TwoTone'
import { Link } from 'react-router-dom'
import { HOME_FAQS } from '../../content/home'

export function Faq() {
  return (
    <section className="kf-sec kf-wrap kf-faq kf-cols" id="faq" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title"><TwoTone>Frequently asked questions</TwoTone></h2>
        <Link className="kf-link" to="/resources/faq">
          Read all questions
        </Link>
      </div>
      <div>
        {HOME_FAQS.map((item, i) => (
          <details key={item.q} open={i === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
