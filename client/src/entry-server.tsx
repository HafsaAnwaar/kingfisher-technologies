import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import { takePageMeta } from './app/usePageMeta'
import { FEATURE_NAV, PLATFORM_BUSINESS, PLATFORM_OPERATIONS, SOLUTION_NAV } from './content/nav-config'
import { LEGAL_DOCS, legalPath } from './content/legal'
import { canonicalUrl, HOME_JSON_LD } from './content/seo'

export { canonicalUrl, SITE_NAME, SITE_URL } from './content/seo'

export const NOT_FOUND = '/404'

/** Waits for the page's own file to load, then returns the finished HTML and its title and description. */
export async function render(url: string) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App prerendered />
    </StaticRouter>,
    {
      // Keeps the content in reading order instead of moving large parts to the end.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onError: (error) => {
        throw error
      },
    },
  )
  return { html: await new Response(prelude).text(), meta: takePageMeta() }
}

const NAMES: Record<string, string> = {
  '/platform': 'Platform',
  '/features': 'Features',
  '/solutions': 'Solutions',
  '/portals': 'Portals',
  '/portals/customer': 'Customer portal',
  '/portals/vendor': 'Vendor portal',
  '/security': 'Security',
  '/customers': 'Customers',
  '/pricing': 'Pricing',
  '/about': 'About Us',
  '/careers': 'Careers',
  '/contact': 'Contact',
  '/resources': 'Resources',
  '/resources/faq': 'FAQ',
  '/resources/guides': 'Guides',
  '/resources/insights': 'Insights',
  '/resources/product-updates': 'Product updates',
  ...Object.fromEntries(
    [...PLATFORM_OPERATIONS, ...PLATFORM_BUSINESS, ...FEATURE_NAV, ...SOLUTION_NAV].map((item) => [item.to, item.label]),
  ),
  ...Object.fromEntries(LEGAL_DOCS.map((doc) => [legalPath(doc.slug), doc.title])),
}

/** Structured data: the company on the homepage, the path to the page elsewhere. */
export function jsonLd(route: string) {
  if (route === '/') return HOME_JSON_LD
  if (route === NOT_FOUND) return null
  const parent = `/${route.split('/')[1]}`
  const trail = ['/', ...(parent !== route && NAMES[parent] ? [parent] : []), route]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((path, i) => {
      const name = path === '/' ? 'Home' : NAMES[path]
      if (!name) throw new Error(`${path} has no breadcrumb name`)
      return { '@type': 'ListItem', position: i + 1, name, item: canonicalUrl(path) }
    }),
  }
}

const SOURCES: Record<string, string> = {
  '/platform': 'platform/PlatformHubPage',
  '/platform/*': 'platform/ModulePage',
  '/features': 'features/FeaturesHubPage',
  '/features/*': 'features/FeaturePage',
  '/solutions': 'solutions/SolutionsHubPage',
  '/solutions/*': 'solutions/SolutionPage',
  '/portals': 'portals/PortalsHubPage',
  '/portals/customer': 'portals/CustomerPortalPage',
  '/portals/vendor': 'portals/VendorPortalPage',
  '/security': 'security/SecurityPage',
  '/customers': 'customers/CustomersPage',
  '/pricing': 'pricing/PricingPage',
  '/about': 'about/AboutPage',
  '/careers': 'careers/CareersPage',
  '/contact': 'contact/ContactPage',
  '/resources': 'resources/ResourcesHubPage',
  '/resources/faq': 'resources/FaqPage',
  '/resources/guides': 'resources/GuidesPage',
  '/resources/insights': 'resources/InsightsPage',
  '/resources/product-updates': 'resources/ProductUpdatesPage',
  '/legal/*': 'legal/LegalPage',
  [NOT_FOUND]: 'NotFoundPage',
}

/** The source files a page needs besides the main script. Must match the routes in App.tsx. */
export function pageSources(route: string) {
  if (route === '/') return []
  const page = SOURCES[route] ?? SOURCES[route.replace(/\/[^/]+$/, '/*')]
  if (!page) throw new Error(`${route} has no source file`)
  return ['src/layouts/MarketingLayout.tsx', `src/pages/${page}.tsx`]
}
