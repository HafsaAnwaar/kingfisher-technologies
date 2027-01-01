import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Story } from '../../components/page/Sections'
import { PUBLIC_CONTACT_EMAIL, PUBLIC_CONTACT_MAILTO } from '../../content/site-contact'

export function CareersPage() {
  return (
    <PageShell
      end={null}
      meta={{
        title: 'Careers',
        description:
          'Interested in freight and software? Learn about the work at KingFisher Technologies and how to introduce yourself to the team.',
      }}
    >
      <Hero
        layout="center"
        plain
        title="Work on software that freight teams use all day"
        text="Our users have cut-off times, missing documents and customers waiting for an answer. We build tools that help."
      />
      <Cards
        title="The kind of work we do"
        columns={3}
        items={[
          { title: 'Product and design', text: 'Turn complicated freight processes into screens that are easy to follow.' },
          { title: 'Engineering', text: 'Build reliable tools for jobs, documents, portals and accounts.' },
          { title: 'Customer solutions', text: 'Learn how a freight company works and help it set up KingFisher.' },
        ]}
      />
      <Story title="Open roles" id="open-roles">
        <p>We have no open roles listed on this page at the moment.</p>
        <p>
          You can still introduce yourself. Write to{' '}
          <a className="kf-link" href={PUBLIC_CONTACT_MAILTO}>
            {PUBLIC_CONTACT_EMAIL}
          </a>{' '}
          and tell us what you do, what you have worked on and why freight interests you.
        </p>
      </Story>
    </PageShell>
  )
}
