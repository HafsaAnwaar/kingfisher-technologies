import { Articles } from '../../components/page/Articles'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { RESOURCE_GUIDES } from '../../content/resources'

export function GuidesPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Software Guides',
        description:
          'Read how a shipment moves from quotation to invoice, what portal users can see, and which security questions to ask a software company.',
      }}
    >
      <Hero
        layout="center"
        plain
        parent={{ to: '/resources', label: 'Resources' }}
        title="Guides"
        text="Step-by-step explanations of how freight work runs in KingFisher."
      />
      <Articles items={RESOURCE_GUIDES} label="Guides on this page" />
    </PageShell>
  )
}
