import { Hero } from '../components/page/Hero'
import { PageShell } from '../components/page/PageShell'
import { Related } from '../components/page/Sections'

export function NotFoundPage() {
  return (
    <PageShell end={null} meta={{ title: 'Page Not Found', description: 'This page does not exist or has moved.', noindex: true }}>
      <Hero
        layout="center"
        plain
        title="We could not find that page"
        text="The address may be mistyped, or the page may have moved. Try one of these instead."
      />
      <Related
        title="Go to"
        links={[
          { to: '/', label: 'Home', note: 'Start from the beginning.' },
          { to: '/platform', label: 'Platform', note: 'Every module in KingFisher.' },
          { to: '/solutions', label: 'Solutions', note: 'Find your type of company.' },
          { to: '/contact', label: 'Contact', note: 'Ask a question or book a demo.' },
        ]}
      />
    </PageShell>
  )
}
