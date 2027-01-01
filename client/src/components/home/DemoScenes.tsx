import type { CSSProperties } from 'react'
import { Check, Ship } from 'lucide-react'

/**
 * One small picture for each demo step. Everything is drawn in its finished
 * state and CSS animates towards it, so it also reads correctly without motion.
 */
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

const Tick = () => (
  <i className="dm-tick">
    <Check size={11} strokeWidth={3.5} />
  </i>
)

const FIELDS: [string, string, number][] = [
  ['Your name', 'Omar', 0.4],
  ['How can we help?', 'Sea and air imports', 1.2],
]

function FormScene() {
  return (
    <>
      {FIELDS.map(([label, value, d]) => (
        <div className="dm-field" key={label} style={at(d)}>
          <small>{label}</small>
          <span>
            <em>{value}</em>
          </span>
        </div>
      ))}
      <div className="dm-send">
        <span className="dm-press" style={at(2.5)}>
          Send
        </span>
        <span className="dm-in" style={at(3)}>
          <Tick /> Sent
        </span>
      </div>
    </>
  )
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

function TimeScene() {
  return (
    <>
      <div className="dm-mail dm-in" style={at(0.3)}>
        When does your team have time?
      </div>
      <div className="dm-mail is-reply dm-in" style={at(1.4)}>
        Tuesday morning
      </div>
      <div className="dm-days">
        {DAYS.map((day, n) => (
          <div key={day} className={n === 1 ? 'is-set' : undefined} style={at(2.6)}>
            {day}
          </div>
        ))}
      </div>
      <div className="dm-note dm-in" style={at(3.1)}>
        <Tick /> Tuesday, 10:00
      </div>
    </>
  )
}

const STAGES: [string, string][] = [
  ['Quotation', 'Approved'],
  ['Documents', 'Shared'],
  ['Tracking', 'In transit'],
  ['Invoice', 'Ready'],
]

function ShipmentScene() {
  return (
    <>
      <div className="dm-route">
        <i>
          <Ship size={16} />
        </i>
      </div>
      <ul className="dm-stages">
        {STAGES.map(([name, value], n) => (
          <li key={name} style={at(0.5 + n * 0.9)}>
            <Tick />
            <b>{name}</b>
            <span>{value}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

const PLAN: [string, string][] = [
  ['Modules', 'Sea, Documents, Accounts'],
  ['Setup', 'Users, customers, first job'],
  ['Price', 'For the modules you choose'],
]

function PlanScene() {
  return (
    <ul className="dm-plan">
      {PLAN.map(([name, value], n) => (
        <li className="dm-in" key={name} style={at(0.5 + n * 1.1)}>
          <Tick />
          <div>
            <small>{name}</small>
            <b>{value}</b>
          </div>
        </li>
      ))}
    </ul>
  )
}

export const DEMO_SCENES = [FormScene, TimeScene, ShipmentScene, PlanScene]
