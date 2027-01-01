import { useEffect, useRef, useState } from 'react'
import { Check, Pause, Play, Ship } from 'lucide-react'

/** One sample job: what each step says before it starts, while it runs and once it is finished. */
const STEPS = [
  { name: 'Quotation', next: 'Next', now: 'With the customer', done: 'Approved, AED 8,400' },
  { name: 'Job file', next: 'After approval', now: 'Opening the job', done: 'JOB/FI/2026/00231' },
  { name: 'Documents', next: 'After the job file', now: 'Uploading', done: 'Bill of lading shared' },
  { name: 'Tracking', next: 'After departure', now: 'In transit', done: 'Arrived in Dubai' },
  { name: 'Invoice', next: 'Next, after arrival', now: 'Being prepared', done: 'Sent to customer' },
]
const TRACKING = 3

/** Plays the job from quotation to invoice, holds the finished job for a moment and starts again. */
export function HeroJob() {
  // Without motion the page shows the job in transit, as the built page does.
  const [step, setStep] = useState(TRACKING)
  const [motion, setMotion] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!bar.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setMotion(true)
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    watcher.observe(bar.current)
    return () => watcher.disconnect()
  }, [])

  const state = `hero-job${motion ? ' has-motion' : ''}${playing && inView ? ' is-running' : ''}`
  const ship = step < TRACKING ? 'is-start' : step === TRACKING ? 'is-sailing' : 'is-there'

  return (
    <div className={state} ref={bar}>
      <p>
        <small>
          Sample shipment
          {motion ? (
            <button
              type="button"
              aria-label={playing ? 'Pause the sample shipment' : 'Play the sample shipment'}
              onClick={() => setPlaying((on) => !on)}
            >
              {playing ? <Pause size={11} aria-hidden="true" /> : <Play size={11} aria-hidden="true" />}
            </button>
          ) : null}
        </small>
        <b>
          Karachi{' '}
          <span className={`hero-route ${ship}`} role="img" aria-label="to">
            <i>
              <Ship size={15} />
            </i>
          </span>{' '}
          Dubai
        </b>
      </p>
      <ol>
        {STEPS.map((item, n) => {
          const phase = n < step ? 'done' : n === step ? 'now' : 'next'
          return (
            <li key={item.name} className={`is-${phase}`}>
              <i>{phase === 'done' ? <Check size={12} strokeWidth={3.5} aria-hidden="true" /> : null}</i>
              <b>{item.name}</b>
              <small key={phase}>{item[phase]}</small>
            </li>
          )
        })}
      </ol>
      {/* Keeps the time: when its animation ends, the next step begins. */}
      <span className="hero-clock" key={step} onAnimationEnd={() => setStep((step + 1) % (STEPS.length + 1))} />
    </div>
  )
}
