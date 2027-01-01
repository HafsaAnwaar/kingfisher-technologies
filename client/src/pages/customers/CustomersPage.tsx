import { CustomerVoices } from '../../components/customer-voices/CustomerVoices'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Pictures, Questions, Related } from '../../components/page/Sections'
import { SOLUTIONS, solutionPath } from '../../content/solutions'

export function CustomersPage() {
  return (
    <PageShell
      meta={{
        title: 'Customers and Freight Operators',
        description:
          'See how freight forwarders, NVOCCs, brokers, warehouses and transport companies use KingFisher, and read what freight teams say about it.',
      }}
    >
      <Hero
        layout="center"
        title="Made for companies that move freight"
        text="KingFisher is used for forwarding, consolidation, customs, storage and delivery work."
        more={{ to: '/solutions', label: 'See solutions' }}
      />
      <CustomerVoices />
      <Pictures
        title="What teams change first"
        items={[
          { screen: 'film-stages', title: 'One job file', text: 'Sales, operations and accounts stop keeping separate versions of the same shipment.', to: '/features/operations' },
          { screen: 'film-shipment', title: 'Fewer status calls', text: 'Customers check progress and download documents in their portal.', to: '/portals/customer' },
          { screen: 'page-documents', title: 'Documents in one place', text: 'Papers are attached to the shipment, with access set for each file.', to: '/features/documents' },
          { screen: 'film-invoice', title: 'Invoices from the job', text: 'Accounts bills the charges that operations has already recorded.', to: '/features/finance' },
        ]}
      />
      <Related
        title="Find your type of company"
        links={SOLUTIONS.map((s) => ({ to: solutionPath(s.slug), label: s.name, note: s.tagline }))}
      />
      <Questions
        title="Before you decide"
        items={[
          ['Can we speak to a customer?', 'Ask us after your demo. We will check whether a company with similar work is able to talk to you.'],
          ['Can you show our own process?', 'Yes. Tell us about a typical shipment when you book, and we will use it in the demo.'],
          ['What should we prepare?', 'Bring a recent job, the documents you issue and the reports you rely on.'],
        ]}
      />
    </PageShell>
  )
}
