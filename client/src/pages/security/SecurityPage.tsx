import { CreditCard, FileLock2, KeyRound, MapPin, ShieldCheck, UsersRound } from 'lucide-react'
import { Hero } from '../../components/page/Hero'
import { PageShell } from '../../components/page/PageShell'
import { Cards, Questions, Related, Story, Table } from '../../components/page/Sections'

export function SecurityPage() {
  return (
    <PageShell
      meta={{
        title: 'Security and Privacy',
        description:
          'How KingFisher keeps company data separate, controls access by role, protects documents, limits public tracking and handles online payments.',
      }}
    >
      <Hero
        layout="center"
        title="Your freight data, seen by the right people"
        text="KingFisher keeps each company’s records apart and controls what staff, customers and vendors can open."
        more={{ to: '/legal/data-protection', label: 'Data protection' }}
      />
      <Cards
        title="How access is protected"
        columns={3}
        items={[
          { Icon: ShieldCheck, title: 'Companies kept apart', text: 'Every company has its own space, open only to its authorised users.' },
          { Icon: KeyRound, title: 'Separate sign-in', text: 'Staff, customers and vendors each use their own entrance.' },
          { Icon: UsersRound, title: 'Access by role', text: 'Each person sees the modules, job types and actions their role allows.' },
          { Icon: FileLock2, title: 'Private documents', text: 'Files open only for users who have permission.' },
          { Icon: MapPin, title: 'Limited public tracking', text: 'It shows progress, never costs, profit or internal notes.' },
          { Icon: CreditCard, title: 'Payments by a provider', text: 'KingFisher records the receipt and does not store full card numbers.' },
        ]}
      />
      <Table
        title="Who can do what"
        columns={['User', 'Access']}
        rows={[
          ['Your administrator', 'Manages users and settings inside your own company account.'],
          ['Your staff', 'Use the modules and job types set for their role.'],
          ['Customers', 'See their own quotations, shipments, invoices and permitted documents.'],
          ['Vendors', 'See assigned jobs and send invoices. They cannot post to your accounts.'],
          ['KingFisher platform administrators', 'Manage company accounts at platform level.'],
        ]}
      />
      <Story title="Protection for user accounts">
        <ul>
          <li>Passwords are stored in a protected form that cannot be read back.</li>
          <li>People join by invitation. Nobody can register themselves into your company.</li>
          <li>Inactive sessions end, and administrators can sign a user out.</li>
          <li>Repeated failed sign-in attempts are slowed down.</li>
          <li>Disabled and locked accounts cannot continue to work.</li>
          <li>Sign-ins and important actions are recorded.</li>
        </ul>
      </Story>
      <Questions
        title="Security questions"
        items={[
          ['Can another company see our data?', 'No. Records belong to your company’s space, and users must sign in to reach them.'],
          ['Can customers see each other’s shipments?', 'No. A customer can open only their own company’s permitted records.'],
          ['What does public tracking show?', 'The progress of a shipment, found by its reference. Commercial details are left out.'],
          ['Can you answer our security questionnaire?', 'Send it through the contact page. We will answer what we can confirm and tell you if something is not available.'],
        ]}
      />
      <Related
        title="Policies"
        links={[
          { to: '/legal/privacy-policy', label: 'Privacy Policy', note: 'How website enquiries and platform data are used.' },
          { to: '/legal/data-protection', label: 'Data Protection', note: 'How business records and documents are handled.' },
        ]}
      />
    </PageShell>
  )
}
