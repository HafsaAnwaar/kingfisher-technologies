import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards } from '../../components/page/Sections'
import { PRODUCT_AREAS } from '../../content/resources'

export function ProductUpdatesPage() {
  return (
    <PageShell
      meta={{
        title: 'Product Updates',
        description:
          'See what KingFisher includes today: freight jobs, customer and vendor portals, accounts, warehouse and reports.',
      }}
    >
      <Hero
        layout="center"
        plain
        parent={{ to: '/resources', label: 'Resources' }}
        title="What KingFisher includes today"
        text="The main areas of the system that you can see in a demo."
      />
      <Cards title="Main areas" columns={3} items={PRODUCT_AREAS} />
    </PageShell>
  )
}
