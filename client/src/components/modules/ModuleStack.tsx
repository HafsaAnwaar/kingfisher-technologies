import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { FILTERS_A, FILTERS_B, MODULE_BY_ID, MODULES, PERSONAS, type FilterDef } from './stack-config'
import './ModuleStack.css'

const ALL = MODULES.map((m) => m.id)
const PIPELINE = PERSONAS[0].pipeline
const FILTERS: FilterDef[] = [...FILTERS_A, ...FILTERS_B]

const tint = (color: string) => ({ '--c': color }) as CSSProperties

function PathIcon({ d, size }: { d: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

/** Visitors switch modules on and off and see which steps of a shipment they cover. */
export function ModuleStack() {
  const [selected, setSelected] = useState<string[]>(ALL)
  const [filter, setFilter] = useState(FILTERS[0])

  const matches = (id: string, cat: string) =>
    filter.id === 'all' || (filter.cat ? cat === filter.cat : Boolean(filter.ids?.includes(id)))

  const steps = PIPELINE.map(([label, ids]) => {
    const active = ids.find((id) => selected.includes(id))
    return { label, on: Boolean(active), module: MODULE_BY_ID[active ?? ids[0]] }
  })
  const covered = Math.round((steps.filter((s) => s.on).length / steps.length) * 100)

  function toggle(id: string) {
    setSelected((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]))
  }

  return (
    <section className="kf-mb" id="modules" aria-labelledby="modules-title">
      <div className="kf-wrap">
        <div className="kf-mb-head">
            <p className="kf-mb-kind">Modules for freight</p>
            <h2 id="modules-title">
              {MODULES.length} modules. One platform. <span>Build your freight stack.</span>
            </h2>
          <p>Switch modules on or off to match your operation. The pipeline below shows which steps of a shipment they cover.</p>
        </div>

        <div className="kf-mb-filters" role="group" aria-label="Highlight modules">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === filter.id} onClick={() => setFilter(f)}>
              {f.l}
            </button>
          ))}
        </div>

        <ul className="kf-mb-grid">
          {MODULES.map((m) => (
            <li key={m.id} className={matches(m.id, m.cat) ? undefined : 'is-dim'} style={tint(m.color)}>
              <button type="button" aria-pressed={selected.includes(m.id)} onClick={() => toggle(m.id)}>
                <span className="kf-mb-icon">
                  <PathIcon d={m.icon} size={19} />
                </span>
                <span className="kf-mb-check">
                  <PathIcon d="M20 6 9 17l-5-5" size={12} />
                </span>
                <b>{m.name}</b>
                <span className="kf-mb-text">{m.desc}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="kf-mb-panel">
          <h3>Your freight pipeline</h3>
          <ol className="kf-mb-pipe">
            {steps.map((step) => (
              <li key={step.label} className={step.on ? 'is-on' : undefined} style={tint(step.module.color)}>
                <span>
                  <PathIcon d={step.module.icon} size={18} />
                </span>
                {step.label}
                {step.on ? null : <span className="kf-mb-sr">, not covered</span>}
              </li>
            ))}
          </ol>
          <div className="kf-mb-sum">
            <p className="kf-mb-count" aria-live="polite">
              <b>{covered}%</b> of the pipeline covered by <b>{selected.length}</b> {selected.length === 1 ? 'module' : 'modules'}
            </p>
            <div>
              {selected.length < ALL.length ? (
                <button type="button" className="kf-btn kf-btn-edge" onClick={() => setSelected(ALL)}>
                  Select all
                </button>
              ) : null}
              <Link className="kf-btn kf-btn-main" to="/contact">
                Book a demo of this stack
              </Link>
            </div>
          </div>
          <ul className="kf-mb-chips" aria-label="Selected modules">
            {MODULES.filter((m) => selected.includes(m.id)).map((m) => (
              <li key={m.id} style={tint(m.color)}>
                {m.to ? <Link to={m.to}>{m.name}</Link> : <span>{m.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
