import { TwoTone } from './TwoTone'
import type { Article } from '../../content/resources'

/** Full articles on one page. Each keeps its own address, such as /resources/guides#quote-to-invoice. */
export function Articles({ items, label }: { items: Article[]; label: string }) {
  return (
    <div className="kf-wrap kp-legal">
      <nav aria-label={label}>
        {items.map((item) => (
          <a key={item.slug} href={`#${item.slug}`}>
            {item.title}
          </a>
        ))}
      </nav>
      <div>
        {items.map((item) => (
          <article key={item.slug} id={item.slug}>
            <h2><TwoTone>{item.title}</TwoTone></h2>
            <p className="kp-lead">{item.blurb}</p>
            {item.sections.map(([heading, text]) => (
              <section key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </section>
            ))}
          </article>
        ))}
      </div>
    </div>
  )
}
