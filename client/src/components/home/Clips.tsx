import { TwoTone } from '../page/TwoTone'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { CLIPS } from '../../content/home'

/** Short silent videos of real screens. A video is only downloaded once this part of the page is on screen. */
export function Clips() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const auto = useRef(false)
  const startNext = useRef(false)
  const clip = CLIPS[current]

  useEffect(() => {
    const el = video.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stoppedByPage = true
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // A visitor who paused the video keeps it paused.
          if (stoppedByPage) el.play().catch(() => {})
          stoppedByPage = false
          auto.current = true
        } else if (!el.paused) {
          stoppedByPage = true
          el.pause()
        }
      },
      { threshold: 0.4 },
    )
    watcher.observe(el)
    return () => watcher.disconnect()
  }, [])

  // The new file is on the player once React has drawn it, so it starts here.
  useEffect(() => {
    if (!startNext.current) return
    startNext.current = false
    video.current?.play().catch(() => {})
  }, [current])

  function show(n: number, byVisitor: boolean) {
    if (n === current) {
      video.current?.play().catch(() => {})
      return
    }
    startNext.current = byVisitor || auto.current
    setCurrent(n)
  }

  function toggle() {
    const el = video.current
    if (!el) return
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  return (
    <section className="kf-wrap kf-sec" id="videos" aria-labelledby="clips-title">
      <div className="kf-head">
        <h2 id="clips-title"><TwoTone>See the software at work</TwoTone></h2>
        <p>Four short videos of real KingFisher screens. No sound, and none longer than 15 seconds.</p>
      </div>
      <div className="kf-clips">
        <div>
          <video
            ref={video}
            src={`/media/clips/${clip.id}.mp4`}
            poster={`/media/clips/${clip.id}.webp`}
            width={1280}
            height={800}
            aria-label={`Video: ${clip.title}. ${clip.text}`}
            muted
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={toggle}
            onEnded={() => show((current + 1) % CLIPS.length, false)}
          />
          <div className="kf-film-foot">
            <span>Real KingFisher screens with sample data.</span>
            <button type="button" aria-label={playing ? 'Pause the video' : 'Play the video'} onClick={toggle}>
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div>
          <ul>
            {CLIPS.map((item, n) => (
              <li key={item.id}>
                <button type="button" aria-pressed={n === current} onClick={() => show(n, true)}>
                  <img src={`/media/clips/${item.id}.webp`} alt="" width={1280} height={800} loading="lazy" />
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                    <small>{item.seconds} seconds</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="kf-clips-ask">
            Want to see this with one of your shipments?{' '}
            <Link className="kf-link" to="/contact">
              Book a demo
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
