import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Compare, Questions, Related, ScreenPoints, Steps } from '../../components/page/Sections'

export function VendorPortalPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Vendor Portal',
        description:
          'A portal for carriers, agents and transporters to see assigned jobs, share documents, send purchase invoices and check due dates.',
      }}
    >
      <Hero
        parent={{ to: '/portals', label: 'Portals' }}
        title="Give vendors their jobs, not your books"
        text="Carriers, agents and transporters see the work you assign, share documents and send invoices for your team to review."
        screen="film-vendor-jobs"
      />
      <Steps
        title="How work goes back and forth"
        steps={[
          ['You assign a job', 'The vendor sees it in their list, with the documents they need.'],
          ['They do the work', 'Delivery papers are added to the same job.'],
          ['They send an invoice', 'It arrives against the job number.'],
          ['You review it', 'Approve and post it, or return it with a question.'],
        ]}
      />
      <ScreenPoints
        title="Purchase invoices without the email chase"
        text="Vendors enter the invoice against the job, so your team knows what it is for."
        screen="film-vendor-invoice"
        points={[
          ['Job number', 'Every invoice belongs to a job.'],
          ['Attached files', 'Vendors can add their own invoice copy.'],
          ['Your approval', 'Nothing is posted until your staff accept it.'],
          ['Due dates', 'Vendors can see what is open and when it is due.'],
        ]}
      />
      <Compare
        title="Clear limits on access"
        beforeTitle="Vendors cannot"
        afterTitle="Vendors can"
        before={['Approve or post an invoice', 'See jobs given to other vendors', 'See your customer prices or profit']}
        after={['Open the jobs assigned to them', 'Share documents and send invoices', 'Check their own balances and due dates']}
      />
      <Related
        title="Related pages"
        links={[
          { to: '/portals/customer', label: 'Customer portal', note: 'For the companies whose cargo you move.' },
          { to: '/features/vendors', label: 'Vendor Management', note: 'Manage vendor records, jobs and costs.' },
        ]}
      />
      <Questions
        title="Questions about the vendor portal"
        items={[
          ['Do vendors need their own KingFisher account?', 'No. You invite them to your portal, and they use a separate vendor sign-in.'],
          ['Can vendors raise a dispute?', 'Yes, where you have turned this on.'],
          ['Can we decide what each vendor sees?', 'Yes. Vendors see only assigned jobs, along with the documents and cost information you share.'],
        ]}
      />
    </PageShell>
  )
}
