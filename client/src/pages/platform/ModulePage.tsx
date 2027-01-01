import { useParams } from 'react-router-dom'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Compare, Explorer, Facts, Intro, Pictures, Questions, Related, ScreenPoints, Steps, StickyRows, Zigzag } from '../../components/page/Sections'
import { CARD_ICONS } from '../../content/nav-menu-icons'
import { PLATFORM_MODULE_BY_SLUG, modulePath } from '../../content/platform-modules'
import { NotFoundPage } from '../NotFoundPage'

export function ModulePage() {
  const { slug = '' } = useParams()
  const page = PLATFORM_MODULE_BY_SLUG[slug]
  if (!page) return <NotFoundPage />

  const steps = <Steps title={page.steps.title} steps={page.steps.items} />
  const panel = page.panel ? <ScreenPoints {...page.panel} /> : null
  const problem = page.problem ? <Compare {...page.problem} /> : null

  const explorer = <Explorer {...page.explorer} />
  const tools = (
    <Cards
      title={page.tools.title}
      text={page.tools.text}
      items={page.tools.items.map(([icon, title, text]) => ({ title, text, Icon: CARD_ICONS[icon] }))}
    />
  )

  return (
    <PageShell key={slug} meta={page.meta}>
      <Hero
        parent={{ to: '/platform', label: 'Platform' }}
        title={page.title}
        text={page.text}
        screen={page.screen}
        layout={page.layout === 'rows' ? 'center' : 'split'}
      />
      {page.facts ? <Facts items={page.facts} /> : null}
      <Intro title={page.intro.title}>{page.intro.text}</Intro>
      {page.layout === 'panel' ? (
        <>
          {explorer}
          {problem}
          {panel}
          {steps}
          <Pictures {...page.gallery} />
          {tools}
        </>
      ) : null}
      {page.layout === 'rows' && page.rows ? (
        <>
          <StickyRows title={page.rows.title} rows={page.rows.items} />
          {steps}
          <Zigzag {...page.gallery} />
          {explorer}
          {problem}
          {tools}
        </>
      ) : null}
      {page.layout === 'cards' && page.cards ? (
        <>
          <Cards title={page.cards.title} items={page.cards.items.map(([title, text]) => ({ title, text }))} />
          {explorer}
          {panel}
          {steps}
          <Zigzag {...page.gallery} />
          {tools}
        </>
      ) : null}
      <Related
        title="Works well with"
        links={page.related.flatMap((other) => {
          const m = PLATFORM_MODULE_BY_SLUG[other]
          return m ? [{ to: modulePath(other), label: m.name, note: m.tagline }] : []
        })}
      />
      <Questions title={`Questions about ${page.name}`} items={page.faqs} />
    </PageShell>
  )
}
