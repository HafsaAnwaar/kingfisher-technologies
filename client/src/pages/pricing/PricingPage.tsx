import { Link } from 'react-router-dom'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Questions, Table } from '../../components/page/Sections'

const PLANS = [
  { name: 'Starter', text: 'For a company with one or two freight modes.', points: ['Up to 4 job modules', 'Guided setup', 'Finance & Accounts as an extra'] },
  { name: 'Growth', text: 'For a company that runs several modes.', points: ['Up to 8 job modules', 'Guided setup and training', 'Finance & Accounts available'] },
  { name: 'Enterprise', text: 'For larger groups, branches and NVOCC work.', points: ['All modules', 'Dedicated setup', 'Finance & Accounts included'] },
]

export function PricingPage() {
  return (
    <PageShell
      meta={{
        title: 'Pricing and Plans',
        description:
          'KingFisher pricing depends on your modules, freight modes and monthly jobs. Compare Starter, Growth and Enterprise, then ask for a quotation.',
      }}
      end={{
        title: 'Ask for a price based on your work',
        text: 'Tell us your freight modes, number of users and usual monthly jobs. We will suggest a plan and send you a quotation.',
      }}
    >
      <Hero
        layout="center"
        title="Pay for the modules your company needs"
        text="Your price depends on the modules, freight modes and number of jobs you handle each month."
        plain
      />
      <section className="kf-wrap kp-plans" aria-label="Plans">
        {PLANS.map((plan) => (
          <div key={plan.name}>
            <h2>{plan.name}</h2>
            <p>{plan.text}</p>
            <ul>
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link
              className={plan.name === 'Growth' ? 'kf-btn kf-btn-main' : 'kf-btn kf-btn-edge'}
              to="/contact"
              aria-label={`Get a price for ${plan.name}`}
            >
              Get a price
            </Link>
          </div>
        ))}
      </section>
      <Table
        title="Compare plans"
        columns={['', 'Starter', 'Growth', 'Enterprise']}
        rows={[
          ['Job modules', 'Up to 4', 'Up to 8', 'All'],
          ['Freight modes', '1 or 2', 'Several', 'Several, plus NVOCC'],
          ['Branches and users', 'Standard', 'Expanded', 'Agreed with you'],
          ['Finance & Accounts', 'Extra', 'Available', 'Included'],
          ['Setup', 'Guided', 'Guided, with training', 'Dedicated'],
        ]}
      />
      <Cards
        title="How we work out your price"
        columns={3}
        items={[
          { title: 'Tell us about your work', text: 'Share your freight modes, users, branches and monthly jobs.' },
          { title: 'See it in a demo', text: 'We show the modules that match what you do, so you can decide which ones you need.' },
          { title: 'Get a quotation', text: 'You receive one price for the plan and a separate price for setup.' },
        ]}
      />
      <Questions
        title="Pricing questions"
        items={[
          ['Why are prices not listed?', 'A small air forwarder and an NVOCC with several branches need different things. We quote after we understand your work.'],
          ['Do you charge for each shipment?', 'Your monthly number of jobs helps decide the plan. The quotation explains any limits.'],
          ['Is there a free trial?', 'We start with a guided demo. If you need to test the system first, ask us about a trial project.'],
          ['Can we add modules later?', 'Yes. You can add modules as your company grows.'],
        ]}
      />
    </PageShell>
  )
}
