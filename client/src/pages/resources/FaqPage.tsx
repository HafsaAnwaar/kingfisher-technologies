import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Questions } from '../../components/page/Sections'
import { FAQ_GROUPS } from '../../content/resources'

export function FaqPage() {
  return (
    <PageShell
      meta={{
        title: 'Freight Software Questions and Answers',
        description:
          'Answers about KingFisher freight software: freight modes, portals, tracking, accounting, online payments, user access and getting started.',
      }}
      end={{ title: 'Still have a question?', text: 'Ask it here. We will answer by email, or show you in a demo.' }}
    >
      <Hero
        layout="center"
        plain
        parent={{ to: '/resources', label: 'Resources' }}
        title="Frequently asked questions"
        text="Short answers about KingFisher, its portals, accounts and access."
      />
      <div className="kp-faqs">
        {FAQ_GROUPS.map((group) => (
          <Questions key={group.title} title={group.title} items={group.items} all />
        ))}
      </div>
    </PageShell>
  )
}
