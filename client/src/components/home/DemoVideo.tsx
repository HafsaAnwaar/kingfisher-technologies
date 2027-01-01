import { useState } from 'react'

const EMBED =
  'https://www.youtube-nocookie.com/embed/ce5A7uPs1PA?autoplay=1&controls=1&rel=0&playsinline=1&fs=1&iv_load_policy=3'

const sources = (type: string) => [640, 1280].map((w) => `/media/site/demo-video-${w}.${type} ${w}w`).join(', ')
const SIZES = '(min-width: 1000px) 700px, 100vw'

/** The product walkthrough. YouTube is contacted only after the visitor presses play. */
export function DemoVideo() {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="kf-video">
      {playing ? (
        <iframe
          src={EMBED}
          title="KingFisher product demo video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Watch the product demo video">
          <picture>
            <source type="image/avif" srcSet={sources('avif')} sizes={SIZES} />
            <img
              src="/media/site/demo-video-1280.webp"
              srcSet={sources('webp')}
              sizes={SIZES}
              width={1280}
              height={720}
              alt="KingFisher dashboard with total jobs, pending quotations, receivables and delivered jobs"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <span className="kf-video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30">
              <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
            </svg>
          </span>
          <span className="kf-video-label" aria-hidden="true">
            Watch the product demo
          </span>
        </button>
      )}
    </div>
  )
}
