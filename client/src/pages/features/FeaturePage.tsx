import { TwoTone } from '../../components/page/TwoTone'
import { useParams } from 'react-router-dom'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Screen } from '../../components/page/Screen'
import { Cards, Questions, Related } from '../../components/page/Sections'
import { FEATURE_BY_SLUG } from '../../content/features'
import { PLATFORM_MODULE_BY_SLUG, modulePath } from '../../content/platform-modules'
import { NotFoundPage } from '../NotFoundPage'

export function FeaturePage() {
  const { slug = '' } = useParams()
  const page = FEATURE_BY_SLUG[slug]
  if (!page) return <NotFoundPage />

  return (
    <PageShell key={slug} meta={page.meta}>
      <Hero
        parent={{ to: '/features', label: 'Features' }}
        title={page.title}
        text={page.text}
        screen={page.screen}
      />
      <Cards
        title={page.tasksTitle}
        text={page.who}
        items={page.tasks.map(([title, text]) => ({ title, text }))}
      />
      {page.second ? (
        <section className="kf-wrap kp-sec" aria-labelledby="second-title">
          <div className="kp-wide">
            <div>
              <h2 id="second-title"><TwoTone>{page.second.title}</TwoTone></h2>
              <p>{page.second.text}</p>
            </div>
            <Screen id={page.second.screen} />
          </div>
        </section>
      ) : null}
      <Related
        title="Where you will use it"
        links={page.relatedModules.flatMap((other) => {
          const m = PLATFORM_MODULE_BY_SLUG[other]
          return m ? [{ to: modulePath(other), label: m.name, note: m.tagline }] : []
        })}
      />
      <Questions title="Common questions" items={page.faqs} />
    </PageShell>
  )
}
