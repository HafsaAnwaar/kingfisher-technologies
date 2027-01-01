import { ContactForm } from '../../components/page/ContactForm'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Steps } from '../../components/page/Sections'
import { PUBLIC_CONTACT_EMAIL, PUBLIC_CONTACT_MAILTO } from '../../content/site-contact'

export function ContactPage() {
  return (
    <PageShell
      end={null}
      meta={{
        title: 'Book a Demo or Contact Us',
        description:
          'Book a KingFisher demo, ask about pricing or get help with your account. Send a message or email inquiry@kingfishertec.com.',
      }}
    >
      <Hero
        plain
        title="Book a demo or ask us a question"
        text="Tell us what you move and which tools you use today. We will show you the parts of KingFisher that matter to you."
      >
        <ContactForm />
      </Hero>
      <Steps
        title="What happens after you ask for a demo"
        steps={[
          ['We write to you', 'We ask a few questions and agree a time.'],
          ['You see your process', 'We follow one of your typical shipments through the system.'],
          ['You get a plan', 'We suggest modules, setup steps and a price.'],
        ]}
      />
      <Cards
        title="Who to ask for"
        text={
          <>
            Prefer email? Write to{' '}
            <a className="kf-link" href={PUBLIC_CONTACT_MAILTO}>
              {PUBLIC_CONTACT_EMAIL}
            </a>{' '}
            and put the topic in the subject line.
          </>
        }
        items={[
          { title: 'Sales', text: 'Demos, plans and prices.' },
          { title: 'Support', text: 'Help for companies already using KingFisher.' },
          { title: 'Partnerships', text: 'Resellers, setup partners and technology companies.' },
          { title: 'Press', text: 'Questions from journalists and analysts.' },
        ]}
      />
    </PageShell>
  )
}
