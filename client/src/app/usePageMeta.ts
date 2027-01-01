import { useEffect } from 'react'
import { canonicalUrl, type PageMeta } from '../content/seo'

function setAttr(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.append(el)
  }
  el.setAttribute(attr, value)
}

function setMeta(key: 'name' | 'property', name: string, content: string) {
  setAttr(`meta[${key}="${name}"]`, 'content', content, () => {
    const el = document.createElement('meta')
    el.setAttribute(key, name)
    return el
  })
}

let rendered: PageMeta | undefined

/** Build only: returns what the page just rendered said about itself. */
export function takePageMeta() {
  const meta = rendered
  rendered = undefined
  return meta
}

/** Keeps the title, description and canonical correct when moving between pages. */
export function usePageMeta({ title, description, path }: PageMeta) {
  if (import.meta.env.SSR) rendered = { title, description, path }

  useEffect(() => {
    const robots = document.head.querySelector('meta[name="robots"]')
    // An empty path means "keep this address out of search results".
    if (!path) {
      document.title = title
      setMeta('name', 'description', description)
      setMeta('name', 'robots', 'noindex')
      document.head.querySelector('link[rel="canonical"]')?.remove()
      return
    }
    robots?.remove()
    const url = canonicalUrl(path)
    // The built page carries structured data for its own address only.
    if (document.head.querySelector('link[rel="canonical"]')?.getAttribute('href') !== url) {
      document.head.querySelector('script[type="application/ld+json"]')?.remove()
    }
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setAttr('link[rel="canonical"]', 'href', url, () => {
      const el = document.createElement('link')
      el.setAttribute('rel', 'canonical')
      return el
    })
  }, [title, description, path])
}
