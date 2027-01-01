import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  BarChart3, Bell, Boxes, Calculator, Check, Clock, CreditCard, FileText, Landmark, MousePointer2, PackageCheck,
  PackageMinus, PackagePlus, Pause, Plane, Play, ReceiptText, Settings, Ship, Stamp, TrendingUp, Truck, User,
  type LucideIcon,
} from 'lucide-react'
import { SCREENS, type ScreenId } from '../../content/pages/screens'
import { SHOTS, type Block, type Cell, type Chip, type IconName } from '../../content/shots'
import './shot.css'

const ICONS: Record<IconName, LucideIcon> = {
  air: Plane, sea: Ship, road: Truck, box: PackageCheck, file: FileText, invoice: ReceiptText, check: Check, bell: Bell,
  user: User, pay: CreditCard, chart: BarChart3, bank: Landmark, clock: Clock, gear: Settings, out: PackageMinus,
  in: PackagePlus, store: Boxes, calc: Calculator, sales: TrendingUp, stamp: Stamp,
}

/** Seconds before a part appears. */
const wait = (seconds: number) => ({ '--d': `${seconds.toFixed(2)}s` }) as CSSProperties

function Icon({ name }: { name: IconName }) {
  const Glyph = ICONS[name]
  return <Glyph strokeWidth={1.9} />
}

export function Status({ chip, d }: { chip: Chip; d: number }) {
  return (
    <span className={`shot-chip is-${chip.tone}${chip.was ? ' is-turning' : ''}`} style={wait(d)}>
      <span>{chip.s}</span>
      {chip.was ? <i>{chip.was}</i> : null}
    </span>
  )
}

function Value({ cell, d, turn }: { cell: Cell; d: number; turn: number }) {
  return (
    <span className="shot-fill" style={wait(d)}>
      {typeof cell === 'string' ? cell : <Status chip={cell} d={turn} />}
    </span>
  )
}

function Table({ block, d }: { block: Extract<Block, { k: 'table' }>; d: number }) {
  const cell = (i: number) => ({ className: block.keep.includes(i) ? undefined : 'is-extra', style: { flexGrow: block.w[i] } })
  return (
    <div className="shot-table">
      <div className="shot-row is-head">
        {block.cols.map((name, i) => (
          <span key={name} {...cell(i)}>
            {name}
          </span>
        ))}
      </div>
      {block.rows.map((row, r) => (
        <div className="shot-row" key={r}>
          {row.map((value, i) => (
            <span key={i} {...cell(i)}>
              <Value cell={value} d={d + r * 0.2 + i * 0.07} turn={2.3 + r * 0.45} />
            </span>
          ))}
        </div>
      ))}
      {block.foot ? (
        <div className="shot-row is-foot shot-in" style={wait(d + block.rows.length * 0.2 + 0.4)}>
          <span>{block.foot[0]}</span>
          <span>{block.foot[1]}</span>
        </div>
      ) : null}
    </div>
  )
}

const ROUTE = 'M847 270C868 330 812 392 780 432Q752 474 732 470C704 446 676 432 644 446Q596 470 566 450C530 412 486 362 424 316'

function RouteMap() {
  return (
    <div className="shot-map">
      <div className="shot-map-sea">
        <img src="/media/route-map.svg" alt="" width={1000} height={567} loading="lazy" decoding="async" />
        <svg viewBox="0 0 1000 567">
          <path className="shot-route-plan" d={ROUTE} />
          <path className="shot-route" d={ROUTE} pathLength={1} />
          <circle className="shot-port" cx="847" cy="270" r="8" />
          <circle className="shot-port" cx="424" cy="316" r="8" />
          <g className="shot-ship" style={{ offsetPath: `path("${ROUTE}")` }}>
            <circle r="21" />
            <path transform="translate(-12 -12)" d="M12 2v2M12 9.2V13M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6M19.4 19A11.6 11.6 0 0 0 21 13l-8.2-3.6a2 2 0 0 0-1.6 0L3 13a11.6 11.6 0 0 0 2.8 7.8M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          </g>
          <text x="838" y="246" textAnchor="middle">Shanghai</text>
          <text x="406" y="296" textAnchor="middle">Jebel Ali</text>
        </svg>
      </div>
      <div className="shot-map-card">
        <div className="shot-item">
          <span className="shot-dot">
            <Icon name="sea" />
          </span>
          <span>
            <b>MV Gulf Pioneer</b>
            <small>Voyage GP412E</small>
          </span>
        </div>
        <div className="shot-ends">
          <span>
            <b>Shanghai</b>
            <small>Left 9 Dec</small>
          </span>
          <span>
            <b>Jebel Ali</b>
            <small>Due 3 Jan</small>
          </span>
        </div>
        <div className="shot-bar">
          <span />
        </div>
        <div className="shot-mini">
          <span className="shot-in" style={wait(1.6)}>
            <small>Containers</small>
            <b>1</b>
          </span>
          <span className="shot-in" style={wait(1.8)}>
            <small>Transit time</small>
            <b>25 days</b>
          </span>
        </div>
        <div className="shot-item shot-in" style={wait(2.6)}>
          <span>
            <b>KFSU4821903</b>
            <small>40&apos; HC</small>
          </span>
          <Status chip={{ s: 'Loaded', tone: 'ok' }} d={0} />
        </div>
      </div>
    </div>
  )
}

export function Part({ block, d }: { block: Block; d: number }): ReactNode {
  switch (block.k) {
    case 'table':
      return <Table block={block} d={d} />
    case 'map':
      return <RouteMap />
    case 'fields':
      return (
        <div className="shot-fields">
          {block.items.map(([label, value], i) => (
            <span key={label} className={block.hot?.includes(i) ? 'is-hot' : undefined} style={wait(2.2 + i * 0.12)}>
              <small>{label}</small>
              <b>
                <Value cell={value} d={d + i * 0.13} turn={0} />
              </b>
            </span>
          ))}
        </div>
      )
    case 'stages':
      return (
        <div className="shot-stages">
          {block.items.map((name, i) => (
            <span key={name} style={wait(d + i * 0.32)}>
              <i>
                <Check strokeWidth={3} />
              </i>
              {name}
            </span>
          ))}
        </div>
      )
    case 'miles':
      return (
        <div className="shot-miles">
          {block.items.map(([name, note], i) => (
            <span key={name} style={wait(d + i * 0.55)}>
              <i>
                <Check strokeWidth={3} />
              </i>
              <b>{name}</b>
              <small>{note}</small>
            </span>
          ))}
          {block.next ? (
            <span className="is-next">
              <i />
              <b>{block.next}</b>
              <small>Next update</small>
            </span>
          ) : null}
        </div>
      )
    case 'tabs':
      return (
        <div className="shot-tabs">
          {block.items.map((name, i) => (
            <span key={name} className={i === block.on ? 'is-on' : undefined}>
              {name}
            </span>
          ))}
        </div>
      )
    case 'docs':
      return (
        <div className="shot-docs">
          {block.items.map(([name, note, access], i) => (
            <div key={name} className="shot-item shot-in" style={wait(d + i * 0.24)}>
              <span className="shot-dot">
                <Icon name="file" />
              </span>
              <span>
                <b>{name}</b>
                <small>{note}</small>
              </span>
              <Status chip={access} d={2 + i * 0.4} />
            </div>
          ))}
        </div>
      )
    case 'list':
      return (
        <div className="shot-docs">
          {block.items.map(([icon, name, note, chip], i) => (
            <div key={name} className="shot-item shot-in" style={wait(d + i * 0.22)}>
              <span className="shot-dot">
                <Icon name={icon} />
              </span>
              <span>
                <b>{name}</b>
                <small>{note}</small>
              </span>
              {chip ? <Status chip={chip} d={2.1 + i * 0.5} /> : null}
            </div>
          ))}
        </div>
      )
    case 'stats':
      return (
        <div className="shot-stats">
          {block.items.map(([label, value], i) => (
            <span key={label}>
              <small>{label}</small>
              <b>
                <Value cell={value} d={d + i * 0.3} turn={0} />
              </b>
            </span>
          ))}
        </div>
      )
    case 'margin': {
      const top = Math.max(...block.items.map(([, sale]) => sale))
      return (
        <div className="shot-margin">
          {block.items.map(([name, sale, cost], i) => (
            <div key={name}>
              <span>{name}</span>
              {/* Square root keeps small charges visible beside large ones. */}
              <span className="shot-bars" style={{ width: `${Math.sqrt(sale / top) * 100}%`, ...wait(d + 0.3 + i * 0.22) }}>
                <i style={{ width: `${(cost / sale) * 100}%` }} />
                <i />
              </span>
              <b className="shot-in" style={wait(d + 0.9 + i * 0.22)}>
                +{(sale - cost).toLocaleString('en-US')}
              </b>
            </div>
          ))}
          <p>
            <i /> Cost <i /> Profit
          </p>
        </div>
      )
    }
    case 'form':
      return (
        <div className="shot-form">
          {block.items.map(([label, value], i) => (
            <span key={label}>
              <small>{label}</small>
              <b>
                <span className="shot-type" style={wait(d + i * 0.38)}>
                  {value}
                </span>
              </b>
            </span>
          ))}
        </div>
      )
    case 'tiles':
      return (
        <div className="shot-tiles">
          {block.items.map(([icon, name, note], i) => (
            <span key={name} className={i === block.on ? 'shot-in is-on' : 'shot-in'} style={wait(d + i * 0.14)}>
              <span className="shot-dot">
                <Icon name={icon} />
              </span>
              <b>{name}</b>
              <small>{note}</small>
              {i === block.on ? <Pointer /> : null}
            </span>
          ))}
        </div>
      )
    case 'act':
      return (
        <div className="shot-act">
          <span>
            <b>{block.title}</b>
            <small>{block.text}</small>
          </span>
          {block.other ? <span className="shot-btn is-plain">{block.other}</span> : null}
          <span className="shot-btn">
            <span>{block.button}</span>
            <i>
              <Check strokeWidth={3} />
              {block.done}
            </i>
            <Pointer />
          </span>
        </div>
      )
  }
}

function Pointer() {
  return (
    <span className="shot-pointer">
      <MousePointer2 fill="#0A2942" stroke="#FFF" strokeWidth={1.6} />
    </span>
  )
}

const LOOP = 9000

type Props = {
  id: ScreenId
  /** Plays again and again while on screen, with a pause button. */
  loop?: boolean
  /** Starts at once, for a view the visitor has just switched to. */
  now?: boolean
  paused?: boolean
}

/**
 * A simplified KingFisher screen that builds itself when it scrolls into view.
 * Without JavaScript, or with reduced motion, it shows the finished picture.
 */
export function ShotView({ id, loop, now, paused = false }: Props) {
  const shot = SHOTS[id]
  const box = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'still' | 'wait' | 'play'>(now ? 'play' : 'still')
  const [round, setRound] = useState(0)
  const [seen, setSeen] = useState(false)
  const [stopped, setStopped] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let first = true
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setSeen(entry.isIntersecting)
        // A picture already on screen when the page opens is not wiped away.
        if (entry.isIntersecting) {
          if (!first) setPhase('play')
        } else {
          setPhase('wait')
          setRound((n) => n + 1)
        }
        first = false
      },
      { threshold: 0.3 },
    )
    watcher.observe(el)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    if (!loop || !seen || stopped) return
    const timer = setTimeout(
      () => {
        setPhase('play')
        setRound((n) => n + 1)
      },
      phase === 'still' ? 2600 : LOOP,
    )
    return () => clearTimeout(timer)
  }, [loop, seen, stopped, phase, round])

  let start = 0.35
  return (
    <div className="shot-box">
      <div ref={box} className={`shot is-${phase}${paused || stopped ? ' is-paused' : ''}`} role="img" aria-label={SCREENS[id]}>
        <div className="shot-scale" key={round} aria-hidden="true">
          <div className="shot-win">
            <div className="shot-top">
              <img src="/favicon.png" alt="" width={96} height={96} loading="lazy" />
              <span>{shot.place}</span>
              <i />
              <i />
              <i />
            </div>
            <div className={shot.body[0].k === 'map' ? 'shot-body is-map' : 'shot-body'}>
              <div className="shot-title">
                <b>{shot.title}</b>
                {shot.chip ? <Status chip={shot.chip} d={3.1} /> : null}
              </div>
              {shot.body.map((block, i) => {
                const part = <Part key={i} block={block} d={start} />
                start += 0.45
                return part
              })}
            </div>
          </div>
          {shot.float ? (
            <div className="shot-float">
              <span className="shot-dot">
                <Icon name={shot.float.icon} />
              </span>
              <span>
                <b>{shot.float.title}</b>
                <small>{shot.float.text}</small>
              </span>
            </div>
          ) : null}
        </div>
      </div>
      {loop ? (
        <button type="button" className="shot-pause" aria-label={stopped ? 'Play the picture' : 'Pause the picture'} onClick={() => setStopped((on) => !on)}>
          {stopped ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  )
}
