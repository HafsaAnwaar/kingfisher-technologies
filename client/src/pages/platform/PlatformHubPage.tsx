import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Questions, StickyRows } from '../../components/page/Sections'
import { PLATFORM_MODULE_ICONS } from '../../content/platform-module-icons'
import { PLATFORM_MODULES, modulePath } from '../../content/platform-modules'

export function PlatformHubPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Management System',
        description:
          'One freight management system for quotations, air, sea and road jobs, customs, warehouse, documents, tracking and accounts. Choose the modules you need.',
      }}
    >
      <Hero
        layout="center"
        title="A freight management system for the whole company"
        text="Sales, operations, documentation, customs, warehouse and accounts work from the same shipment records."
        more={{ to: '/pricing', label: 'See plans' }}
        screen="film-modes"
      />
      <StickyRows
        title="What happens to a shipment in KingFisher"
        rows={[
          {
            screen: 'film-quote',
            title: 'Agree the price',
            text: 'Send a quotation and let the customer accept, reject or negotiate online.',
            link: { to: '/features/quotations', label: 'See quotations' },
          },
          {
            screen: 'film-sea',
            title: 'Move the cargo',
            text: 'Open the job for the right freight mode, add the details and record each milestone.',
            link: { to: '/features/operations', label: 'See operations' },
          },
          {
            screen: 'page-documents',
            title: 'Handle the papers',
            text: 'Prepare freight documents, follow customs clearance and choose who can see each file.',
            link: { to: '/platform/documentation', label: 'See documentation' },
          },
          {
            screen: 'film-shipment',
            title: 'Inform the customer',
            text: 'Progress appears in the customer portal and on public tracking.',
            link: { to: '/portals', label: 'See the portals' },
          },
          {
            screen: 'film-profit',
            title: 'Close the accounts',
            text: 'Check profit, send the invoice and post it to the ledger.',
            link: { to: '/platform/finance-accounts', label: 'See finance and accounts' },
          },
        ]}
      />
      <Cards
        title="Choose the modules you need"
        text="Start with the work you do today. You can add other modules later."
        columns={3}
        items={PLATFORM_MODULES.map((m) => ({
          title: m.name,
          text: m.tagline,
          Icon: PLATFORM_MODULE_ICONS[m.slug]?.Icon,
          to: modulePath(m.slug),
        }))}
      />
      <Questions
        title="Questions about the platform"
        items={[
          ['Do we have to use every module?', 'No. Choose the modules that match your work. They use the same customers, jobs and charges, so you can add more without starting again.'],
          ['Do we need to install anything?', 'No. KingFisher runs in the browser.'],
          ['Can several branches use it?', 'Yes. You can set up companies and branches, then choose what each person can see.'],
          ['Can we bring our existing data?', 'Tell us what you have and which format it is in. We will agree what to move as part of the setup plan.'],
        ]}
      />
    </PageShell>
  )
}
