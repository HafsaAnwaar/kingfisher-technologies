import type { ScreenId } from './pages/screens'

export type FeaturePage = {
  slug: string
  name: string
  tagline: string
  meta: { title: string; description: string }
  title: string
  text: string
  screen: ScreenId
  second?: { screen: ScreenId; title: string; text: string }
  tasksTitle: string
  tasks: [title: string, text: string][]
  who: string
  relatedModules: string[]
  faqs: [question: string, answer: string][]
}

export const FEATURES: FeaturePage[] = [
  {
    slug: 'operations',
    name: 'Operations Management',
    tagline: 'All freight modes in one job list, with milestones and costs.',
    meta: {
      title: 'Freight Operations Management',
      description: 'See air, sea, road, courier, NVOCC, customs and warehouse jobs in one list, with milestones, costs and clear handovers between departments.',
    },
    title: 'See every job, whatever the freight mode',
    text: 'Operations works from one list, while each job keeps the fields and milestones its mode needs.',
    screen: 'film-modes',
    second: { screen: 'film-stages', title: 'Handovers without a handover email', text: 'The job shows what has happened, from enquiry to the current stage. The next department opens the same file and carries on.' },
    tasksTitle: 'What operations can do',
    tasks: [
      ['Open the right type of job', 'Air, sea, NVOCC, road, courier, customs or warehouse.'],
      ['Update milestones', 'Record progress once for staff and customers.'],
      ['Watch the costs', 'See sale, cost and gross profit on the job.'],
      ['Find what needs attention', 'List delayed jobs and jobs not yet invoiced.'],
    ],
    who: 'Used by operations, customer service and branch managers.',
    relatedModules: ['air-freight', 'sea-freight', 'nvocc', 'land-courier', 'customs', 'warehouse'],
    faqs: [
      ['Can we start with one freight mode?', 'Yes. Start with the modes you need and add others later.'],
      ['Can we separate branches?', 'Yes. Companies and branches can be set up under one account.'],
    ],
  },
  {
    slug: 'shipments',
    name: 'Shipment Management',
    tagline: 'Bookings that connect accepted quotations to jobs.',
    meta: {
      title: 'Shipment Booking and Management',
      description: 'Turn accepted quotations into shipment bookings and jobs, with cargo, container and party details carried forward. See KingFisher in a demo.',
    },
    title: 'Turn an accepted quotation into a booked shipment',
    text: 'The parties, route, cargo and prices carry forward, so the booking starts with the details sales has already agreed.',
    screen: 'film-stages',
    second: { screen: 'film-shipment', title: 'Customers can follow their own shipment', text: 'They see milestones and permitted documents in the portal, but never your costs.' },
    tasksTitle: 'What a shipment record does',
    tasks: [
      ['Connects sales and operations', 'It sits between the quotation and the job.'],
      ['Holds cargo details', 'Weights, dimensions, packages and containers.'],
      ['Groups related work', 'Link house and master shipments, or several jobs.'],
      ['Shows the status', 'Everyone can see if it is booked, moving or delivered.'],
    ],
    who: 'Used by sales, operations and customer service.',
    relatedModules: ['air-freight', 'sea-freight', 'tracking', 'documentation'],
    faqs: [
      ['Is a shipment the same as a job?', 'No. The shipment is the booking. The job is the work done to move it.'],
      ['Can one shipment have several jobs?', 'Yes. For example, a sea job can be followed by customs clearance and road delivery.'],
    ],
  },
  {
    slug: 'quotations',
    name: 'Quotation Management',
    tagline: 'Prepare, check and send quotations that customers answer online.',
    meta: {
      title: 'Freight Quotation Software',
      description: 'Prepare freight quotations, check them, send them, and let customers accept, reject or negotiate online. Accepted quotations become shipments and jobs.',
    },
    title: 'Freight quotations that customers can answer online',
    text: 'Prepare the price, have it checked and send it. The customer replies in the portal, and you convert it to a shipment.',
    screen: 'film-quote',
    second: { screen: 'film-costing', title: 'The agreed price reaches accounts', text: 'Quoted charges carry through to the job, where accounts uses them to create the invoice.' },
    tasksTitle: 'What sales can do',
    tasks: [
      ['Build the quotation', 'Add services, routes, charges and validity dates.'],
      ['Check before sending', 'Ask a colleague to verify it first.'],
      ['Get a clear reply', 'The customer accepts, rejects or sends a counter offer.'],
      ['Convert it', 'Create the shipment and job from the accepted quotation.'],
    ],
    who: 'Used by sales, customer service and your customers.',
    relatedModules: ['finance-accounts', 'tracking', 'documentation'],
    faqs: [
      ['Can customers negotiate?', 'Yes. After you send a quotation, they can reply with a counter offer in the portal.'],
      ['Are jobs created automatically?', 'No. Your team decides when to convert an accepted quotation.'],
    ],
  },
  {
    slug: 'customers',
    name: 'Customer Management',
    tagline: 'One record for contacts, credit, shipments and portal users.',
    meta: {
      title: 'Freight Customer Management',
      description: 'Keep customer contacts, credit limits, quotations, shipments, invoices and portal users on one record that sales, operations and accounts share.',
    },
    title: 'One customer record for the whole company',
    text: 'Sales, operations and accounts use the same contacts, addresses and credit terms.',
    screen: 'film-shipment',
    second: { screen: 'film-pay', title: 'Give customers their own sign-in', text: 'Invite people from each company to the portal. They see only the quotations, shipments, documents and invoices that belong to them.' },
    tasksTitle: 'What you can keep on record',
    tasks: [
      ['Company details', 'Contacts, addresses and tax information.'],
      ['Credit terms', 'Limits and payment days, visible to accounts.'],
      ['Linked work', 'Quotations, shipments, jobs and invoices.'],
      ['Portal users', 'Who can sign in, and which documents they can see.'],
    ],
    who: 'Used by sales, customer service and finance.',
    relatedModules: ['finance-accounts', 'tracking', 'documentation'],
    faqs: [
      ['Can one customer see another customer’s shipments?', 'No. Each portal user is limited to their own company’s records.'],
      ['Who invites portal users?', 'Your administrators and staff who have permission.'],
    ],
  },
  {
    slug: 'vendors',
    name: 'Vendor Management',
    tagline: 'Assigned jobs, documents and purchase invoices in one place.',
    meta: {
      title: 'Freight Vendor Management',
      description: 'Assign work to carriers, agents and transporters, exchange documents and receive purchase invoices for review through a separate vendor portal.',
    },
    title: 'Work with carriers and transporters in one place',
    text: 'Vendors see the jobs you give them and send in their invoices. Your team keeps control of approval and posting.',
    screen: 'film-vendor-jobs',
    second: { screen: 'film-vendor-invoice', title: 'Purchase invoices arrive against the job', text: 'The vendor fills in the invoice. Your team compares it with the expected cost before accepting it.' },
    tasksTitle: 'What you can manage',
    tasks: [
      ['Assign jobs', 'Share only the work that vendor will do.'],
      ['Exchange documents', 'Send instructions and collect delivery papers.'],
      ['Review invoices', 'Check each one before it reaches your accounts.'],
      ['Track payments', 'See what is due and how long it has been open.'],
    ],
    who: 'Used by operations, finance and your vendors.',
    relatedModules: ['finance-accounts', 'documentation', 'land-courier'],
    faqs: [
      ['Can a vendor change our accounts?', 'No. They can send an invoice for review. Only your staff can approve and post it.'],
      ['Can a vendor see work given to others?', 'No. They see only their own jobs and invoices.'],
    ],
  },
  {
    slug: 'documents',
    name: 'Document Management',
    tagline: 'Shipment files with access settings for customers and vendors.',
    meta: {
      title: 'Shipment Document Management',
      description: 'Store shipment documents on the job and choose which files customers and vendors can view or download. Document management for freight companies.',
    },
    title: 'Keep every shipment document in the right place',
    text: 'Attach files to the job, then choose who can view or download each one.',
    screen: 'page-documents',
    second: { screen: 'film-shipment', title: 'Customers help themselves', text: 'Permitted documents appear in the customer portal next to the shipment they belong to.' },
    tasksTitle: 'What your team can do',
    tasks: [
      ['Collect files', 'Store booking, customs and delivery papers on the job.'],
      ['Set access', 'Choose view, download or no access for customers and vendors.'],
      ['Find things quickly', 'Open the job to see all its documents.'],
      ['Mark a file as final', 'Show which version should be used.'],
    ],
    who: 'Used by documentation, operations, customers and vendors.',
    relatedModules: ['documentation', 'customs', 'tracking'],
    faqs: [
      ['How is this different from Documentation?', 'Documentation creates freight papers such as bills of lading. Document Management stores files and controls who can open them.'],
      ['Are documents shown on public tracking?', 'No. Public tracking shows progress only.'],
    ],
  },
  {
    slug: 'finance',
    name: 'Financial Management',
    tagline: 'Invoices, payments, balances and job profit.',
    meta: {
      title: 'Freight Invoicing and Financial Management',
      description: 'Create invoices from job charges, record payments, follow receivables and payables, and see the profit on each shipment. Book a KingFisher demo.',
    },
    title: 'Invoice from the job and follow the money',
    text: 'Create sales and purchase invoices from agreed charges, then see what has been paid and what is still open.',
    screen: 'film-invoice',
    second: { screen: 'film-pay', title: 'Let customers pay online', text: 'Turn on online payment and a payment provider handles the checkout. KingFisher records the receipt against the invoice.' },
    tasksTitle: 'What finance can do',
    tasks: [
      ['Raise invoices', 'Use the charges already on the job.'],
      ['Adjust them', 'Issue credit notes and debit notes.'],
      ['Match payments', 'Record receipts and payments against open invoices.'],
      ['Check job profit', 'Compare sale with cost for every shipment.'],
    ],
    who: 'Used by finance, accounts and management.',
    relatedModules: ['finance-accounts', 'reports'],
    faqs: [
      ['Does KingFisher store card numbers?', 'It does not store full card numbers. A payment provider handles the card payment.'],
      ['Is there a general ledger?', 'Yes. The Finance & Accounts page explains the ledger, statements and bank reconciliation.'],
    ],
  },
  {
    slug: 'business-intelligence',
    name: 'Business Intelligence',
    tagline: 'Management figures from finance, sales and operations.',
    meta: {
      title: 'Freight Business Intelligence',
      description: 'Follow profit, sales activity and operational performance with management reports built from your own jobs, invoices and customer records.',
    },
    title: 'Understand how the freight business is doing',
    text: 'Managers see profit, sales activity and open work, using figures from the records each team maintains.',
    screen: 'film-profit',
    second: { screen: 'page-reports', title: 'Reports grouped by department', text: 'Sales, operations, NVOCC, documentation and management each have their own set.' },
    tasksTitle: 'Questions you can answer',
    tasks: [
      ['Where do we make money?', 'Look at profit by job, customer and trade lane.'],
      ['What has not been billed?', 'List completed jobs without an invoice.'],
      ['Is sales following up?', 'Review leads, calls and campaign results.'],
      ['How healthy are the accounts?', 'Open the profit and loss, balance sheet and ageing.'],
    ],
    who: 'Used by management, finance, sales and operations.',
    relatedModules: ['reports', 'finance-accounts'],
    faqs: [
      ['Is there one dashboard for everything?', 'There are separate views for finance, operations and sales, so each team sees the figures it works with.'],
      ['Does it cover NVOCC?', 'Yes. You can review voyage profit, use of capacity and trade lanes.'],
    ],
  },
  {
    slug: 'users-permissions',
    name: 'Users & Permissions',
    tagline: 'Roles that decide what each person can see and do.',
    meta: {
      title: 'User Roles and Permissions',
      description: 'Give each member of staff access to the modules, job types and actions their role needs, with separate sign-in for customers and vendors.',
    },
    title: 'Give each person the access their job needs',
    text: 'Set modules, job types and actions by role, and change them when responsibilities change.',
    screen: 'page-users',
    tasksTitle: 'What administrators can control',
    tasks: [
      ['Roles', 'Choose the modules and actions for each role.'],
      ['Job types', 'Limit staff to the freight modes they handle.'],
      ['Sign-in', 'Staff, customers and vendors each have their own entrance.'],
      ['Sessions', 'Sign out inactive users, or end a session yourself.'],
    ],
    who: 'Used by administrators and branch managers.',
    relatedModules: ['reports', 'finance-accounts'],
    faqs: [
      ['Can our administrator see other companies?', 'No. An administrator manages users inside your own company account only.'],
      ['Can we hide profit from some staff?', 'Yes. You can limit costing and financial information by role.'],
    ],
  },
  {
    slug: 'activity-monitoring',
    name: 'Activity Monitoring',
    tagline: 'Comments, alerts and a history of who did what.',
    meta: {
      title: 'Activity History and Notifications',
      description: 'Keep comments, follow-ups and alerts on the job, with a history of important changes and sign-ins. Activity monitoring for freight teams.',
    },
    title: 'Know what changed, and who changed it',
    text: 'Comments, alerts and important actions stay with the record they belong to.',
    screen: 'page-notifications',
    tasksTitle: 'What gets recorded',
    tasks: [
      ['Comments', 'Discuss the shipment on the job, with files and tags.'],
      ['Alerts', 'Hear about approvals, new invoices and milestones.'],
      ['Change history', 'See important operational and financial actions.'],
      ['Sign-ins', 'Review who signed in and when.'],
    ],
    who: 'Used by operations, customer service, finance and management.',
    relatedModules: ['tracking', 'documentation', 'finance-accounts'],
    faqs: [
      ['Can customers read our comments?', 'No. Internal comments are visible to staff only.'],
      ['How are alerts sent?', 'Inside KingFisher and, for many events, by email.'],
    ],
  },
]

export const FEATURE_BY_SLUG = Object.fromEntries(FEATURES.map((f) => [f.slug, f])) as Record<
  string,
  FeaturePage | undefined
>

export function featurePath(slug: string) {
  return `/features/${slug}`
}
