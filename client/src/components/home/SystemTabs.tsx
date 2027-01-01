import { TwoTone } from '../page/TwoTone'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Pause, Play } from 'lucide-react'
import { SYSTEM_TABS } from '../../content/home'
import { SYSTEM_SCREENS } from '../../content/system-screens'
import { ShotView } from '../shot/Shot'
import { moveTab } from './tabKeys'

export function SystemTabs() {
  const [current, setCurrent] = useState(0)
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [inView, setInView] = useState(false)
  const [changed, setChanged] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const running = playing && inView

  useEffect(() => {
    // Visitors who ask for less motion choose the points themselves.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
    const body = bodyRef.current
    if (!body) return
    // The film only plays while it is on screen.
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    watcher.observe(body)
    return () => watcher.disconnect()
  }, [])

  function show(tab: number, n: number) {
    setCurrent(tab)
    setScene(n)
    setChanged(true)
  }

  const selectTab = (i: number) => show(i, 0)

  return (
    <section className="kf-sys" id="how-it-works" aria-labelledby="sys-title">
      <div className="kf-wrap">
        <div className="kf-head">
          <h2 id="sys-title"><TwoTone>One system for the whole life of a shipment</TwoTone></h2>
          <p>
            Each team adds its part to the same job, so the next team starts with the details already
            there.
          </p>
        </div>
        <div
          className="kf-pills"
          role="tablist"
          aria-label="What KingFisher covers"
          onKeyDown={(e) => moveTab(e, current, SYSTEM_TABS.length, selectTab)}
        >
          {SYSTEM_TABS.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`sys-tab-${tab.id}`}
              aria-controls={`sys-panel-${tab.id}`}
              aria-selected={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => selectTab(i)}
            >
              {tab.pill}
            </button>
          ))}
        </div>
        <div ref={bodyRef}>
          {SYSTEM_TABS.map((tab, i) => (
            <div
              key={tab.id}
              className="kf-sys-body kf-cols"
              role="tabpanel"
              id={`sys-panel-${tab.id}`}
              aria-labelledby={`sys-tab-${tab.id}`}
              hidden={i !== current}
            >
              <div>
                <h3>{tab.title}</h3>
                <p>{tab.text}</p>
                <ul>
                  {tab.points.map((point, n) => (
                    <li key={point}>
                      <button type="button" aria-pressed={n === scene} onClick={() => show(i, n)}>
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                        {point}
                        {i === current && n === scene ? (
                          <span
                            className={running ? 'kf-sys-time' : 'kf-sys-time is-paused'}
                            onAnimationEnd={() => show(i, (n + 1) % tab.points.length)}
                          />
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
                <Link className="kf-link" to={tab.link.to}>
                  {tab.link.label}
                </Link>
              </div>
              <div>
                <div className="kf-sys-stage">
                  <ShotView
                    key={i === current ? scene : 'first'}
                    id={SYSTEM_SCREENS[tab.id][i === current ? scene : 0]}
                    now={changed && i === current}
                    paused={!playing}
                  />
                </div>
                <div className="kf-film-foot">
                  <span>
                    Simplified KingFisher screens with sample data.
                  </span>
                  <button
                    type="button"
                    aria-label={playing ? 'Pause the screens' : 'Play the screens'}
                    onClick={() => setPlaying((on) => !on)}
                  >
                    {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
