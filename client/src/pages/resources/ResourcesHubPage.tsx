import { CircleQuestionMark, LifeBuoy, ShieldCheck, Sparkles } from 'lucide-react'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Pictures, Related } from '../../components/page/Sections'
import type { ScreenId } from '../../components/page/Screen'
import { RESOURCE_GUIDES, RESOURCE_INSIGHTS } from '../../content/resources'

const GUIDE_SCREENS: Record<string, ScreenId> = {
  'quote-to-invoice': 'film-stages',
  'portals-boundaries': 'film-shipment',
}

export function ResourcesHubPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Software Resources',
        description:
          'Guides, articles and answers about freight software, customer portals, security and moving work between departments.',
      }}
    >
      <Hero
        layout="center"
        plain
        title="Resources for freight teams"
        text="Practical guides and answers to help you compare systems and improve how work moves through your company."
      />
      <Pictures
        title="Start with a guide"
        items={RESOURCE_GUIDES.filter((g) => GUIDE_SCREENS[g.slug]).map((g) => ({
          screen: GUIDE_SCREENS[g.slug],
          title: g.title,
          text: g.blurb,
          to: `/resources/guides#${g.slug}`,
        }))}
      />
      <Related
        title="Articles"
        links={[
          ...RESOURCE_INSIGHTS.map((a) => ({ to: `/resources/insights#${a.slug}`, label: a.title, note: a.blurb })),
          { to: '/resources/guides#security-basics', label: RESOURCE_GUIDES[2].title, note: RESOURCE_GUIDES[2].blurb },
        ]}
      />
      <Cards
        title="More help"
        items={[
          { Icon: CircleQuestionMark, title: 'Questions and answers', text: 'Short answers about the system, access and payments.', to: '/resources/faq' },
          { Icon: Sparkles, title: 'Product updates', text: 'What KingFisher includes today.', to: '/resources/product-updates' },
          { Icon: ShieldCheck, title: 'Security', text: 'How access and company data are handled.', to: '/security' },
          { Icon: LifeBuoy, title: 'Contact us', text: 'Ask a question or get help with your account.', to: '/contact' },
        ]}
      />
    </PageShell>
  )
}
