import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { usePageMeta } from '../../app/usePageMeta'
import { SITE_NAME } from '../../content/seo'
import { DemoRequest } from '../home/DemoRequest'

export type Meta = { title: string; description: string; noindex?: boolean }

/** Sets the page title and description, and closes the page with the demo band. */
export function PageShell({
  meta,
  children,
  end = {},
}: {
  meta: Meta
  children: ReactNode
  /** Heading and text of the demo band. Use null to leave it out. */
  end?: { title?: string; text?: string } | null
}) {
  const { pathname, hash } = useLocation()
  usePageMeta({ title: `${meta.title} | ${SITE_NAME}`, description: meta.description, path: meta.noindex ? '' : pathname })

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      {children}
      {end ? <DemoRequest {...end} /> : null}
    </>
  )
}
