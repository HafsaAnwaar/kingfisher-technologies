export const SITE_URL = 'https://www.kingfishertec.com'
export const SITE_NAME = 'KingFisher Technologies'

export type PageMeta = { title: string; description: string; path: string }

export const HOME_META: PageMeta = {
  title: 'Freight Forwarding Software | KingFisher Technologies',
  description:
    'Freight forwarding software that connects quotations, air, sea and land jobs, documents, customer portals and accounts in one job file. Book a demo.',
  path: '/',
}

/** Used by pages that do not have their own title and description yet. */
export const DEFAULT_META: Omit<PageMeta, 'path'> = {
  title: SITE_NAME,
  description:
    'Freight forwarding software for quotations, multi-mode jobs, documents, portals and accounts.',
}

export const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/media/kingfisher-logo.webp`,
      email: 'inquiry@kingfishertec.com',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export function canonicalUrl(path: string) {
  return SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, ''))
}
