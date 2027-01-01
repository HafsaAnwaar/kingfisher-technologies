import { TwoTone } from '../../components/page/TwoTone'
import { Link, useParams } from 'react-router-dom'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { LEGAL_BY_SLUG, LEGAL_DOCS, legalPath } from '../../content/legal'
import { NotFoundPage } from '../NotFoundPage'

const DESCRIPTIONS: Record<string, string> = {
  'privacy-policy': 'How KingFisher Technologies uses contact details sent through this website, and how data in the platform is processed.',
  terms: 'Terms for using the KingFisher Technologies website, with a note on how access to the platform is agreed.',
  'cookie-policy': 'How the KingFisher Technologies website uses cookies and browser storage for preferences and forms.',
  'data-protection': 'How KingFisher handles company separation, documents, access and activity records in the platform.',
}

export function LegalPage() {
  const { slug = '' } = useParams()
  const doc = LEGAL_BY_SLUG[slug]
  if (!doc) return <NotFoundPage />

  return (
    <PageShell key={slug} end={null} meta={{ title: doc.title, description: DESCRIPTIONS[slug] ?? doc.title }}>
      <Hero layout="center" plain title={doc.title} text={doc.updated} />
      <div className="kf-wrap kp-legal">
        <nav aria-label="Legal documents">
          {LEGAL_DOCS.map((d) => (
            <Link key={d.slug} to={legalPath(d.slug)} aria-current={d.slug === slug ? 'page' : undefined}>
              {d.title}
            </Link>
          ))}
        </nav>
        <div>
          {doc.sections.map((s, i) => (
            <article key={s.heading} id={`legal-${i + 1}`}>
              <h2><TwoTone>{s.heading}</TwoTone></h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
