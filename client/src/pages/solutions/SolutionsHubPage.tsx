import {
  Anchor,
  Bike,
  Building2,
  Globe,
  Network,
  Stamp,
  Truck,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Compare, Pictures } from '../../components/page/Sections'
import { SOLUTIONS, solutionPath } from '../../content/solutions'

const ICONS: Record<string, LucideIcon> = {
  'freight-forwarders': Globe,
  'logistics-companies': Network,
  'nvocc-operators': Anchor,
  'customs-brokers': Stamp,
  'cfs-warehouse': Warehouse,
  'importers-exporters': Building2,
  transporters: Truck,
  'courier-companies': Bike,
}

export function SolutionsHubPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight and Logistics Software Solutions',
        description:
          'Freight software for forwarders, NVOCCs, customs brokers, warehouses, transporters, couriers and logistics companies. Find the setup for your operation.',
      }}
    >
      <Hero
        layout="center"
        title="Find the setup that fits your operation"
        text="A customs broker and an NVOCC do different work. See which parts of KingFisher each type of company uses."
        more={{ to: '/platform', label: 'See the platform' }}
      />
      <Cards
        title="Choose your type of company"
        columns={4}
        items={SOLUTIONS.map((s) => ({
          title: s.name,
          text: s.tagline,
          Icon: ICONS[s.slug],
          to: solutionPath(s.slug),
        }))}
      />
      <Compare
        title="What every operation has in common"
        text="Whatever you move, the same problems appear when each department keeps its own records."
        before={[
          'The same shipment is entered in several places',
          'Customers wait while staff look for an answer',
          'Finished work is invoiced late, or missed',
        ]}
        after={[
          'Departments share one job record',
          'Customers check progress for themselves',
          'Unbilled jobs can be listed at any time',
        ]}
      />
      <Pictures
        title="The same system, set up for different work"
        items={[
          { screen: 'film-sea', title: 'A forwarder’s sea job', text: 'Vessel, containers, documents and charges for one customer.', to: '/platform/sea-freight' },
          { screen: 'page-voyages', title: 'An NVOCC’s voyages', text: 'Sailings with dates, bookings and capacity.', to: '/platform/nvocc' },
          { screen: 'page-customs', title: 'A broker’s clearance job', text: 'Checklist, declaration, queries and release.', to: '/platform/customs' },
          { screen: 'page-asn', title: 'A warehouse’s arrivals', text: 'Expected cargo with customer and job numbers.', to: '/platform/warehouse' },
        ]}
      />
    </PageShell>
  )
}
