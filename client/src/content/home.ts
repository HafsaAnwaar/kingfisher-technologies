/** Homepage text. */
export type SystemTab = {
  id: 'job' | 'modes' | 'customers' | 'vendors' | 'profit'
  pill: string
  title: string
  text: string
  points: string[]
  link: { to: string; label: string }
}

export const SYSTEM_TABS: SystemTab[] = [
  {
    id: 'job',
    pill: 'Follow one job',
    title: 'From enquiry to invoice on one file',
    text: 'The details sales collects carry through to operations and accounts.',
    points: [
      'Customers accept, reject or negotiate quotations in their portal',
      'An accepted quotation becomes a booking, then a job with milestones',
      'Accounts invoices from the charges already on the job',
    ],
    link: { to: '/platform', label: 'See the platform' },
  },
  {
    id: 'modes',
    pill: 'Every freight mode',
    title: 'Each mode gets its own workflow',
    text: 'An air export and an NVOCC voyage are different work, so each has its own type of job.',
    points: [
      'Air jobs with airway bills and flight milestones',
      'Sea FCL and LCL jobs with containers and cut-off dates',
      'NVOCC voyages, land, courier, customs and warehouse',
    ],
    link: { to: '/solutions', label: 'Find your type of operation' },
  },
  {
    id: 'customers',
    pill: 'Keep customers informed',
    title: 'Fewer “any update?” emails',
    text: 'Customers sign in and find the answer on their own shipment.',
    points: [
      'Shipment progress, permitted documents and invoices in one place',
      'Online payment through a provider, when you turn it on',
      'Public tracking by reference, without signing in',
    ],
    link: { to: '/portals/customer', label: 'See the customer portal' },
  },
  {
    id: 'vendors',
    pill: 'Work with vendors',
    title: 'Vendors see their work, not your books',
    text: 'Carriers, agents and transporters work from the jobs you assign to them.',
    points: [
      'Assigned jobs and the documents that go with them',
      'Purchase invoices sent in for your team to review',
      'Due dates and payment information in one view',
    ],
    link: { to: '/portals/vendor', label: 'See the vendor portal' },
  },
  {
    id: 'profit',
    pill: 'Know what you earn',
    title: 'See the profit while the job is open',
    text: 'Sale and cost sit side by side, so problems show before the job is closed.',
    points: [
      'Gross profit on every charge line',
      'Sales and purchase invoices raised from the job',
      'Receivables, payables and general ledger in the same system',
    ],
    link: { to: '/platform/finance-accounts', label: 'See Finance & Accounts' },
  },
]

export const ACCESS = [
  {
    title: 'Customers see their shipments, not your costs',
    text: 'They see their own quotations, shipments, permitted documents and invoices. Your costs, gross profit and internal notes stay with you.',
  },
  {
    title: 'Vendors see the work you give them',
    text: 'They see assigned jobs, related documents and their own invoices. They cannot post to your books or see work given to others.',
  },
  {
    title: 'Staff see what their role allows',
    text: 'You set the modules and job types for each person. Every company on the platform is kept separate.',
  },
]

export const HOME_FAQS = [
  {
    q: 'Who is KingFisher for?',
    a: 'Freight forwarders, NVOCCs, customs brokers and logistics companies that want operations and accounts working from the same records.',
  },
  {
    q: 'Which freight modes does it support?',
    a: 'Air import and export, sea FCL and LCL, NVOCC, land, courier, customs clearance and warehouse. Each has its own type of job.',
  },
  {
    q: 'Does it include accounting?',
    a: 'Yes. It includes job costing, invoices, receivables, payables, vouchers, a general ledger and financial reports. If you plan to keep your current accounting system, bring that to the demo.',
  },
  {
    q: 'Can customers track shipments without logging in?',
    a: 'Yes. They can look up a shipment by its reference. Your costs and internal notes are never shown.',
  },
  {
    q: 'How do online payments work?',
    a: 'A payment provider handles the checkout. KingFisher records the receipt against the invoice and does not store full card numbers.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'There is no native mobile app. KingFisher runs in the browser.',
  },
  {
    q: 'How long does it take to start?',
    a: 'That depends on your modules, users and existing data. We agree a plan with you after the demo.',
  },
]

/** Short videos in public/media/clips, made with tools/home-videos. */
export const CLIPS = [
  { id: 'quote', seconds: 13, title: 'From quotation to job', text: 'Price the shipment, let the customer approve it online and open the job.' },
  { id: 'track', seconds: 11, title: 'Follow a shipment', text: 'Route, vessel, dates and milestones in one view.' },
  { id: 'documents', seconds: 11, title: 'Share documents', text: 'Choose which files the customer or the vendor can open.' },
  { id: 'profit', seconds: 11, title: 'See the profit and invoice', text: 'Compare sale and cost, then send the invoice.' },
]

export const SHOWCASE_LARGE = [
  {
    screen: 'app-customer',
    title: 'Customer portal',
    text: 'Your customer signs in and sees what needs attention first.',
    points: ['Active shipments and their status', 'Quotations waiting for approval', 'Invoices still to be paid'],
    link: { to: '/portals/customer', label: 'See the customer portal' },
    alt: 'KingFisher customer portal home with active shipments, pending quotations, outstanding balance and delivered jobs',
  },
  {
    screen: 'app-tracking',
    title: 'Track and trace',
    text: 'The route, the dates and the container are on one screen. Your team can update milestones by hand, and vessel positions can come from a data provider you connect.',
    points: ['Origin, destination and progress on a map', 'History of departure and arrival changes', 'A PDF to send to the customer'],
    link: { to: '/platform/tracking', label: 'See tracking' },
    alt: 'KingFisher tracking screen with a sea shipment from Shanghai to Jebel Ali on a map',
  },
]

export const SHOWCASE_SMALL = [
  {
    screen: 'film-vendor-jobs',
    title: 'Vendor portal',
    text: 'Transporters and agents see the jobs you give them, with the offer and its status.',
    link: { to: '/portals/vendor', label: 'See the vendor portal' },
    alt: 'KingFisher vendor portal with assigned jobs marked approved, sent or negotiating',
  },
  {
    screen: 'film-accounts',
    title: 'Finance and accounts',
    text: 'Receivables, payables, cheques, bank reconciliation and financial reports.',
    link: { to: '/platform/finance-accounts', label: 'See Finance & Accounts' },
    alt: 'KingFisher accounts menu with payables aging, open items, cheques, bank reconciliation and financial reports',
  },
  {
    screen: 'page-stock',
    title: 'Warehouse stock',
    text: 'Quantities by item and warehouse, with movements, low stock and age.',
    link: { to: '/platform/warehouse', label: 'See Warehouse' },
    alt: 'KingFisher warehouse stock list with items, warehouses and quantities',
  },
]

export const DEMO_STEPS = [
  ['Send the form', 'Tell us what you move and which tools you use today.'],
  ['Agree a time', 'We write to you with a few questions and set a time that suits your team.'],
  ['Watch one shipment', 'We take a typical shipment of yours from quotation to invoice.'],
  ['Get a plan', 'We suggest modules, setup steps and a price.'],
]

export const DEMO_BRING = [
  ['A recent shipment', 'Any mode. Leave out customer names if you prefer.'],
  ['Your document formats', 'A bill of lading, an airway bill or an invoice you use often.'],
  ['The reports you rely on', 'We can check which ones KingFisher already has.'],
  ['The people who will use it', 'Someone from sales, operations and accounts will each ask different questions.'],
]
