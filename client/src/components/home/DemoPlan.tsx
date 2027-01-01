import { TwoTone } from '../page/TwoTone'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { DEMO_BRING, DEMO_STEPS } from '../../content/home'
import { DEMO_SCENES } from './DemoScenes'
import './demo-plan.css'

/** What a visitor can expect after asking for a demo. Each step plays its own small scene, then the next one starts. */
export function DemoPlan() {
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [inView, setInView] = useState(false)
  const steps = useRef<HTMLOListElement>(null)
  const moving = playing && inView

  useEffect(() => {
    // Visitors who ask for less motion choose the steps themselves.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
    if (!steps.current) return
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    watcher.observe(steps.current)
    return () => watcher.disconnect()
  }, [])

  function show(n: number) {
    setStep(n)
    setRun((r) => r + 1)
  }

  return (
    <section className={moving ? 'kf-plan is-moving' : 'kf-plan'} aria-labelledby="plan-title">
      <div className="kf-wrap kf-sec">
        <div className="kf-head">
          <h2 id="plan-title"><TwoTone>What happens when you book a demo</TwoTone></h2>
          <p>You see your own kind of shipment in the system, not a slide show.</p>
        </div>
        <ol ref={steps}>
          {DEMO_STEPS.map(([title, text], n) => {
            const Scene = DEMO_SCENES[n]
            const current = n === step
            return (
              <li key={title} className={current ? 'is-now' : n < step ? 'is-done' : undefined}>
                <h3>
                  <button type="button" aria-current={current ? 'step' : undefined} onClick={() => show(n)}>
                    <span className="kf-plan-dot">{n + 1}</span>
                    <span className="kf-plan-line">
                      {current ? (
                        <i key={run} onAnimationEnd={() => show((n + 1) % DEMO_STEPS.length)} />
                      ) : (
                        <i />
                      )}
                    </span>
                    {title}
                  </button>
                </h3>
                <p>{text}</p>
                <div className="dm-card" key={current ? `${run}-${inView}` : 'still'} aria-hidden="true" onClick={() => show(n)}>
                  <Scene />
                </div>
              </li>
            )
          })}
        </ol>
        <div className="kf-film-foot">
          <span>Examples with sample details.</span>
          <button
            type="button"
            aria-label={playing ? 'Pause the demo steps' : 'Play the demo steps'}
            onClick={() => setPlaying((on) => !on)}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
        </div>
        <div className="kf-plan-bring kf-cols">
          <div>
            <h3>Useful to have with you</h3>
            <p>None of this is required, but it makes the demo closer to your work.</p>
            <Link className="kf-btn kf-btn-main" to="/contact">
              Book a Demo
            </Link>
          </div>
          <ul>
            {DEMO_BRING.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
