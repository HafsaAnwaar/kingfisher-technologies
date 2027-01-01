import images from '../../content/site-images.json'
import './SiteImage.css'

type Entry = { width: number; height: number; widths: number[] }
const IMAGES = images as Record<string, Entry | undefined>

type Props = {
  name: string
  alt: string
  sizes: string
  /** Only for the image visible when the page opens. */
  priority?: boolean
  /** Alternative crop for narrow screens. */
  mobile?: { name: string; media: string; sizes: string }
  className?: string
}

const srcSet = (name: string, entry: Entry, type: string) =>
  entry.widths.map((w) => `/media/site/${name}-${w}.${type} ${w}w`).join(', ')

/**
 * Shows an image prepared by `npm run images`. A planned photo that has not
 * been supplied yet shows a labelled space instead of a stand-in picture.
 */
export function SiteImage({ name, alt, sizes, priority, mobile, className = '' }: Props) {
  const entry = IMAGES[name]
  if (!entry) {
    return (
      <div className={`kf-img-missing ${className}`} data-missing-image={name}>
        <span>Photo to add: {name}</span>
      </div>
    )
  }
  const small = mobile ? IMAGES[mobile.name] : undefined
  const largest = entry.widths[entry.widths.length - 1]
  return (
    <picture className={className}>
      {mobile && small
        ? ['avif', 'webp'].map((type) => (
            <source
              key={`m-${type}`}
              media={mobile.media}
              type={`image/${type}`}
              srcSet={srcSet(mobile.name, small, type)}
              sizes={mobile.sizes}
              width={small.width}
              height={small.height}
            />
          ))
        : null}
      <source type="image/avif" srcSet={srcSet(name, entry, 'avif')} sizes={sizes} />
      <img
        src={`/media/site/${name}-${largest}.webp`}
        srcSet={srcSet(name, entry, 'webp')}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
