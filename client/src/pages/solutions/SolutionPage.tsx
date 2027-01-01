import { useParams } from 'react-router-dom'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Pictures, Questions, Related, Steps, Story } from '../../components/page/Sections'
import { PLATFORM_MODULE_BY_SLUG, modulePath } from '../../content/platform-modules'
import { SOLUTION_BY_SLUG } from '../../content/solutions'
import { NotFoundPage } from '../NotFoundPage'

export function SolutionPage() {
  const { slug = '' } = useParams()
  const page = SOLUTION_BY_SLUG[slug]
  if (!page) return <NotFoundPage />

  return (
    <PageShell key={slug} meta={page.meta}>
      <Hero
        layout="center"
        parent={{ to: '/solutions', label: 'Solutions' }}
        title={page.title}
        text={page.text}
        more={{ to: '/platform', label: 'See the platform' }}
        screen={page.screen}
      />
      <Story title={page.problem.title}>
        {page.problem.text.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Story>
      <Pictures title={page.answersTitle} items={page.answers} />
      <Steps title={page.day.title} steps={page.day.steps} />
      <Related
        title="Modules to start with"
        links={page.modules.flatMap((other) => {
          const m = PLATFORM_MODULE_BY_SLUG[other]
          return m ? [{ to: modulePath(other), label: m.name, note: m.tagline }] : []
        })}
      />
      <Questions title="Common questions" items={page.faqs} />
    </PageShell>
  )
}
