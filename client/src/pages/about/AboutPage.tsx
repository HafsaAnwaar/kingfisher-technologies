import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Pictures, Related, Story } from '../../components/page/Sections'

export function AboutPage() {
  return (
    <PageShell
      meta={{
        title: 'About Us',
        description:
          'KingFisher Technologies makes freight management software that connects sales, operations, documentation, customers, vendors and accounts.',
      }}
    >
      <Hero
        layout="center"
        title="We make software for the people who run freight"
        text="KingFisher Technologies connects the departments, customers and vendors involved in moving a shipment."
        more={{ to: '/platform', label: 'See the platform' }}
      />
      <Story title="Why we do this">
        <p>
          A shipment involves many people. Sales agrees a price, operations books the space, documentation prepares the
          papers and accounts sends the invoice. When each of them works in a different tool, details go missing.
        </p>
        <p>
          We want every quotation, job, document and invoice to stay connected, so freight teams do not have to piece the
          story together after the cargo has moved.
        </p>
      </Story>
      <Story title="What we build">
        <p>
          KingFisher is one system for freight operations and accounts. It covers air, sea, road and courier work, NVOCC
          voyages, customs clearance and warehousing. Customers and vendors have their own portals.
        </p>
        <p>Each company has its own separate space, and administrators decide what each person can see.</p>
      </Story>
      <Pictures
        title="Two views of the same shipment"
        items={[
          { screen: 'film-sea', title: 'What your team sees', text: 'The full job, with cargo, documents, charges and history.' },
          { screen: 'film-shipment', title: 'What your customer sees', text: 'Progress and documents, without your costs or notes.' },
        ]}
      />
      <Cards
        title="What guides our work"
        items={[
          { title: 'Clarity', text: 'People should know what to do next, and who is responsible for it.' },
          { title: 'Accountability', text: 'Important changes are recorded with the job they affect.' },
          { title: 'Real freight work', text: 'We design around how departments pass work to each other.' },
          { title: 'Confidentiality', text: 'Business information is shown only to the people who need it.' },
        ]}
      />
      <Related
        title="Get to know us"
        links={[
          { to: '/customers', label: 'Customers', note: 'Who uses KingFisher and what they say.' },
          { to: '/security', label: 'Security', note: 'How access and company data are handled.' },
          { to: '/careers', label: 'Careers', note: 'Working with us.' },
          { to: '/contact', label: 'Contact', note: 'Ask a question or book a demo.' },
        ]}
      />
    </PageShell>
  )
}
