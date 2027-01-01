import { TwoTone } from './TwoTone'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Pause, Play, X, type LucideIcon } from 'lucide-react'
import { Screen, type ScreenId } from './Screen'

export type Pair = [title: string, text: string]

function Head({ id, title, text, center }: { id: string; title: string; text?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? 'kp-head is-center' : 'kp-head'}>
      <h2 id={id}><TwoTone>{title}</TwoTone></h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}

/** Short facts in one row, under the hero. */
export function Facts({ items }: { items: Pair[] }) {
  return (
    <dl className="kf-wrap kp-facts">
      {items.map(([fact, note]) => (
        <div key={fact}>
          <dt>{fact}</dt>
          <dd>{note}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A centred paragraph that says plainly what the page is about. */
export function Intro({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-intro" aria-labelledby={id}>
      <h2 id={id}><TwoTone>{title}</TwoTone></h2>
      <p>{children}</p>
    </section>
  )
}

export type ScreenItem = { screen: ScreenId; title: string; text: string }

/** A list of topics beside a screen. It plays through them until the visitor chooses one or pauses. */
export function Explorer({ title, text, items }: { title: string; text?: string; items: ScreenItem[] }) {
  const id = useId()
  const [open, setOpen] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [inView, setInView] = useState(false)
  const [changed, setChanged] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
    const box = boxRef.current
    if (!box) return
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    watcher.observe(box)
    return () => watcher.disconnect()
  }, [])

  function show(i: number) {
    setOpen(i)
    setChanged(true)
  }

  return (
    <section className="kp-tint" aria-labelledby={id}>
      <div className="kf-wrap">
        <Head id={id} title={title} text={text} center />
        <div className="kp-explorer" ref={boxRef}>
          <ul>
            {items.map((item, i) => (
              <li key={item.title} className={i === open ? 'is-on' : undefined}>
                <h3>
                  <button type="button" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => {
                      show(i)
                      setPlaying(false)
                    }}
                  >
                    {item.title}
                  </button>
                </h3>
                {i === open && playing ? (
                  <span className={inView ? 'kp-explorer-time' : 'kp-explorer-time is-paused'} onAnimationEnd={() => show((i + 1) % items.length)} />
                ) : null}
                <div id={`${id}-${i}`} className="kp-explorer-text" inert={i !== open}>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="kp-stage">
            <Screen key={open} id={items[open].screen} now={changed} />
            <button
              type="button"
              className="kp-play"
              aria-label={playing ? 'Pause the screens' : 'Play the screens'}
              onClick={() => setPlaying((on) => !on)}
            >
              {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Large screens with text, on alternating sides. */
export function Zigzag({ title, text, items }: { title: string; text?: string; items: ScreenItem[] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} center />
      <ul className="kp-zigzag">
        {items.map((item) => (
          <li key={item.title}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
            <div className="kp-stage">
              <Screen id={item.screen} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** One large screen on a tinted panel, explained by short ticked points. */
export function ScreenPoints({ title, text, screen, points }: { title: string; text: string; screen: ScreenId; points: Pair[] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} center />
      <div className="kp-stage">
        <Screen id={screen} />
      </div>
      <ul className="kp-points">
        {points.map(([name, note]) => (
          <li key={name}>
            <Check size={18} strokeWidth={2.4} aria-hidden="true" />
            <h3>{name}</h3>
            <p>{note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Screens in pairs, each with a caption. */
export function Pictures({ title, text, items }: { title: string; text?: string; items: { screen: ScreenId; title: string; text: string; to?: string }[] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} />
      <ul className="kp-pictures">
        {items.map((item) => (
          <li key={item.title}>
            <div className="kp-stage">
              <Screen id={item.screen} />
            </div>
            <h3>{item.to ? <Link to={item.to}>{item.title}</Link> : item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export type Card = { title: string; text: string; Icon?: LucideIcon; to?: string }

/** Outlined cards. With `to`, the whole card is a link. */
export function Cards({ title, text, items, columns = 4 }: { title?: string; text?: ReactNode; items: Card[]; columns?: 2 | 3 | 4 }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={title ? id : undefined}>
      {title ? <Head id={id} title={title} text={text} /> : null}
      <ul className={`kp-cards is-${columns}`}>
        {items.map(({ title: name, text: note, Icon, to }) => (
          <li key={name} className={to ? 'is-link' : undefined}>
            {Icon ? <Icon size={26} strokeWidth={1.6} aria-hidden="true" /> : null}
            <h3>{to ? <Link to={to}>{name}</Link> : name}</h3>
            <p>{note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The old way beside the KingFisher way. */
export function Compare({ title, text, beforeTitle = 'Without one system', afterTitle = 'With KingFisher', before, after }: { title: string; text?: string; beforeTitle?: string; afterTitle?: string; before: string[]; after: string[] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} />
      <div className="kp-compare">
        <div>
          <h3>{beforeTitle}</h3>
          <ul>
            {before.map((line) => (
              <li key={line}>
                <X size={18} aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{afterTitle}</h3>
          <ul>
            {after.map((line) => (
              <li key={line}>
                <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Ordered steps on a full-width navy band. */
export function Steps({ title, text, steps }: { title: string; text?: string; steps: Pair[] }) {
  const id = useId()
  return (
    <section className="kp-dark" aria-labelledby={id}>
      <div className="kf-wrap">
        <Head id={id} title={title} text={text} />
        <ol className="kp-steps">
          {steps.map(([name, note]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** A list that stays in view while the matching screens scroll past. */
export function StickyRows({ title, text, rows }: { title: string; text?: string; rows: { screen: ScreenId; title: string; text: string; link?: { to: string; label: string } }[] }) {
  const id = useId()
  const listRef = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? [])
    const watcher = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((entry) => entry.isIntersecting)
        if (seen) setCurrent(items.indexOf(seen.target))
      },
      { rootMargin: '-40% 0px -50%' },
    )
    items.forEach((item) => watcher.observe(item))
    return () => watcher.disconnect()
  }, [])

  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} />
      <div className="kp-sticky">
        <ul className="kp-sticky-list" aria-hidden="true">
          {rows.map((row, i) => (
            <li key={row.title} className={i === current ? 'is-on' : undefined}>
              {row.title}
            </li>
          ))}
        </ul>
        <ol ref={listRef} className="kp-rows">
          {rows.map((row) => (
            <li key={row.title}>
              <div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                {row.link ? (
                  <Link className="kf-link" to={row.link.to}>
                    {row.link.label}
                  </Link>
                ) : null}
              </div>
              <div className="kp-stage">
                <Screen id={row.screen} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Heading on the left, reading text on the right. */
export function Story({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  const auto = useId()
  return (
    <section className="kf-wrap kp-story" id={id} aria-labelledby={auto}>
      <h2 id={auto}><TwoTone>{title}</TwoTone></h2>
      <div>{children}</div>
    </section>
  )
}

export function Questions({ title, items, all }: { title: string; items: Pair[]; all?: boolean }) {
  const id = useId()
  return (
    <section className="kf-sec kf-wrap kf-faq kf-cols" aria-labelledby={id}>
      <div>
        <h2 id={id}><TwoTone>{title}</TwoTone></h2>
        {all ? null : (
          <Link className="kf-link" to="/resources/faq">
            Read all questions
          </Link>
        )}
      </div>
      <div>
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Links to neighbouring pages. */
export function Related({ title, links }: { title: string; links: { to: string; label: string; note: string }[] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} />
      <ul className="kp-related">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>
              <span>
                <strong>{link.label}</strong>
                <span>{link.note}</span>
              </span>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Table({ title, text, columns, rows }: { title: string; text?: string; columns: string[]; rows: string[][] }) {
  const id = useId()
  return (
    <section className="kf-wrap kp-sec" aria-labelledby={id}>
      <Head id={id} title={title} text={text} />
      <div className="kp-table" role="region" aria-labelledby={id} tabIndex={0}>
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((cell, i) => (
                  <td key={columns[i + 1]}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
