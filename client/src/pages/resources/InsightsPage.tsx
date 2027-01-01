import { Articles } from '../../components/page/Articles'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { RESOURCE_INSIGHTS } from '../../content/resources'

export function InsightsPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Operations Insights',
        description:
          'Short articles on choosing freight software, passing work between departments and judging what a supplier says about security.',
      }}
    >
      <Hero
        layout="center"
        plain
        parent={{ to: '/resources', label: 'Resources' }}
        title="Insights for freight managers"
        text="Short articles on choosing software and running work between departments."
      />
      <Articles items={RESOURCE_INSIGHTS} label="Articles on this page" />
    </PageShell>
  )
}
