import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Pictures, Questions, Table } from '../../components/page/Sections'

export function PortalsHubPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Customer and Vendor Portals',
        description:
          'Give customers and vendors their own sign-in. Customers follow shipments and invoices, vendors handle assigned jobs, and your costs stay private.',
      }}
    >
      <Hero
        layout="center"
        title="Portals for your customers and your vendors"
        text="Let the companies you work with find their own answers, without giving them access to your internal system."
        more={{ to: '/security', label: 'See how access works' }}
      />
      <Pictures
        title="Two portals, made for different work"
        items={[
          { screen: 'film-shipment', title: 'Customer portal', text: 'Answer quotations, follow shipments, download documents, and view and pay invoices.', to: '/portals/customer' },
          { screen: 'film-vendor-jobs', title: 'Vendor portal', text: 'See assigned jobs, exchange documents, send purchase invoices and check due dates.', to: '/portals/vendor' },
        ]}
      />
      <Table
        title="Who can see what"
        text="You choose the documents to share. The rest follows these rules."
        columns={['Information', 'Customer', 'Vendor', 'Public tracking']}
        rows={[
          ['Shipment progress', 'Their own shipments', 'Their assigned jobs', 'By reference'],
          ['Documents', 'Files you allow', 'Files you allow', 'Not shown'],
          ['Quotations', 'Their own', 'Not shown', 'Not shown'],
          ['Invoices', 'Invoices you send them', 'Invoices they send you', 'Not shown'],
          ['Your costs and gross profit', 'Not shown', 'Only what they charge you', 'Not shown'],
          ['Internal comments', 'Not shown', 'Not shown', 'Not shown'],
        ]}
      />
      <Questions
        title="Questions about the portals"
        items={[
          ['Do portal users see our staff system?', 'No. Customers and vendors each have a separate sign-in and their own pages.'],
          ['Who creates portal accounts?', 'Your administrators invite people from each customer or vendor company.'],
          ['Can customers track without an account?', 'Yes. Public tracking works with a shipment reference.'],
        ]}
      />
    </PageShell>
  )
}
