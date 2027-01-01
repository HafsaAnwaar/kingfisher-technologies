import { TwoTone } from '../page/TwoTone'
import { Link } from 'react-router-dom'
import { SHOWCASE_LARGE, SHOWCASE_SMALL } from '../../content/home'
import { SiteImage } from '../media/SiteImage'

/** Large pictures of real screens, each with a short description and a link to the full page. */
export function Showcase() {
  return (
    <section className="kf-wrap kf-sec kf-show" id="software" aria-labelledby="show-title">
      <div className="kf-head">
        <h2 id="show-title"><TwoTone>What you and your customers see on screen</TwoTone></h2>
        <p>Customers, vendors and your own staff each get screens made for their part of the work.</p>
      </div>
      {SHOWCASE_LARGE.map((item) => (
        <article className="kf-show-large" key={item.screen}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link className="kf-link" to={item.link.to}>
              {item.link.label}
            </Link>
          </div>
          <div className="kf-show-pic">
            <SiteImage
              name={item.screen}
              alt={item.alt}
              sizes="(max-width: 900px) calc(100vw - 60px), 780px"
              mobile={{ name: `${item.screen}-phone`, media: '(max-width: 560px)', sizes: 'calc(100vw - 60px)' }}
            />
          </div>
        </article>
      ))}
      <div className="kf-show-small">
        {SHOWCASE_SMALL.map((item) => (
          <article key={item.screen}>
            <div className="kf-show-pic">
              <SiteImage name={item.screen} alt={item.alt} sizes="(max-width: 900px) calc(100vw - 60px), 380px" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Link className="kf-link" to={item.link.to}>
              {item.link.label}
            </Link>
          </article>
        ))}
      </div>
      <p className="kf-small">Real KingFisher screens. Company names and figures are sample data.</p>
    </section>
  )
}
