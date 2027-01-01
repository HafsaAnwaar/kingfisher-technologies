import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Compare, Facts, Questions, Related, StickyRows } from '../../components/page/Sections'

export function CustomerPortalPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Customer Portal',
        description:
          'A freight customer portal where clients answer quotations, follow shipments, download documents, view invoices and pay online when you allow it.',
      }}
    >
      <Hero
        parent={{ to: '/portals', label: 'Portals' }}
        title="A freight portal your customers can use without calling you"
        text="They sign in and find their quotations, shipments, documents and invoices in one place."
        screen="film-shipment"
      />
      <Facts
        items={[
          ['Their own records only', 'One customer never sees another’s shipments'],
          ['You choose the documents', 'Allow viewing, downloading or neither'],
          ['Runs in the browser', 'Nothing for your customer to install'],
        ]}
      />
      <StickyRows
        title="What customers can do"
        rows={[
          { screen: 'film-quote', title: 'Answer quotations', text: 'Accept, reject or send a counter offer. Your sales team sees the reply on the quotation.' },
          { screen: 'film-shipment', title: 'Follow shipments', text: 'See completed milestones and what comes next, and download the documents you have shared.' },
          { screen: 'film-pay', title: 'Check and pay invoices', text: 'See open balances. If you turn on online payment, a payment provider handles the checkout.' },
          { screen: 'film-track', title: 'Track by reference', text: 'For a quick look, customers can use public tracking without signing in.' },
        ]}
      />
      <Compare
        title="What stays private"
        beforeTitle="Customers cannot see"
        afterTitle="Customers can see"
        before={['Your costs and gross profit', 'Internal comments', 'Other customers’ shipments or invoices']}
        after={['Their quotations and your prices to them', 'Progress on their own shipments', 'Documents and invoices you have shared']}
      />
      <Related
        title="Related pages"
        links={[
          { to: '/portals/vendor', label: 'Vendor portal', note: 'For carriers, agents and transporters.' },
          { to: '/platform/tracking', label: 'Shipment Tracking', note: 'One status for your team and your customers.' },
        ]}
      />
      <Questions
        title="Questions about the customer portal"
        items={[
          ['How do customers get access?', 'Your team invites them. They set up their own sign-in.'],
          ['Can several people from one company use it?', 'Yes. You can invite more than one person for each customer.'],
          ['Does KingFisher store card details?', 'It does not store full card numbers. The payment provider handles the card payment.'],
        ]}
      />
    </PageShell>
  )
}
