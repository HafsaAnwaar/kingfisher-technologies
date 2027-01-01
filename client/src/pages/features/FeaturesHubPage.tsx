import {
  BarChart3,
  Bell,
  Boxes,
  Building2,
  FileText,
  Handshake,
  Receipt,
  Ship,
  UserCog,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Pictures } from '../../components/page/Sections'
import { FEATURE_BY_SLUG, featurePath } from '../../content/features'

const GROUPS: { title: string; text: string; items: [slug: string, Icon: LucideIcon][] }[] = [
  {
    title: 'Sell and move freight',
    text: 'For sales, operations and customer service.',
    items: [
      ['quotations', Receipt],
      ['shipments', Boxes],
      ['operations', Ship],
      ['documents', FileText],
    ],
  },
  {
    title: 'Work with other companies',
    text: 'For the people who deal with customers and suppliers.',
    items: [
      ['customers', Building2],
      ['vendors', Handshake],
    ],
  },
  {
    title: 'Run the business',
    text: 'For finance, management and administrators.',
    items: [
      ['finance', Wallet],
      ['business-intelligence', BarChart3],
      ['users-permissions', UserCog],
      ['activity-monitoring', Bell],
    ],
  },
]

export function FeaturesHubPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Software Features',
        description:
          'Explore KingFisher features for quotations, shipments, operations, documents, customers, vendors, finance, reports, permissions and activity history.',
      }}
    >
      <Hero
        title="Features for the work freight teams do every day"
        text="Find the task you want to improve, and see how KingFisher handles it."
        more={{ to: '/platform', label: 'See the platform' }}
        screen="film-stages"
      />
      {GROUPS.map((group) => (
        <Cards
          key={group.title}
          title={group.title}
          text={group.text}
          columns={group.items.length === 2 ? 2 : 4}
          items={group.items.flatMap(([slug, Icon]) => {
            const f = FEATURE_BY_SLUG[slug]
            return f ? [{ title: f.name, text: f.tagline, Icon, to: featurePath(slug) }] : []
          })}
        />
      ))}
      <Pictures
        title="Included for your customers and vendors"
        text="Each group has its own sign-in and sees only its own records."
        items={[
          { screen: 'film-shipment', title: 'Customer portal', text: 'Quotations, shipments, documents and invoices.', to: '/portals/customer' },
          { screen: 'film-vendor-jobs', title: 'Vendor portal', text: 'Assigned jobs, documents and purchase invoices.', to: '/portals/vendor' },
        ]}
      />
    </PageShell>
  )
}
