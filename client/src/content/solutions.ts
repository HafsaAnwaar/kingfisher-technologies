import type { ScreenId } from './pages/screens'

export type Pair = [title: string, text: string]

export type Solution = {
  slug: string
  name: string
  tagline: string
  meta: { title: string; description: string }
  title: string
  text: string
  screen: ScreenId
  problem: { title: string; text: string[] }
  answersTitle: string
  answers: { screen: ScreenId; title: string; text: string; to: string }[]
  day: { title: string; steps: Pair[] }
  modules: string[]
  faqs: Pair[]
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'freight-forwarders',
    name: 'Freight Forwarders',
    tagline: 'Air, sea and road jobs with documents and accounts in one system.',
    meta: {
      title: 'Freight Forwarder Software',
      description: 'Software for freight forwarders that connects quotations, air, sea and road jobs, documents, customer updates and accounting in one system.',
    },
    title: 'Software for freight forwarders who run every mode',
    text: 'Quote, move, document and invoice each shipment from one job file, whether it goes by air, sea or road.',
    screen: 'film-modes',
    problem: {
      title: 'The shipment moves once. Its details get typed five times.',
      text: [
        'Sales has a quotation, operations has a tracker, documentation has a folder and accounts has a spreadsheet. Each one is right about something, and none of them agree.',
        'KingFisher gives those teams one job to work from. A change made by one department is there when the next one opens the file.',
      ],
    },
    answersTitle: 'How each team works from the same job',
    answers: [
      { screen: 'film-quote', title: 'Sales gets a clear answer', text: 'Customers accept, reject or negotiate the quotation online.', to: '/features/quotations' },
      { screen: 'film-stages', title: 'Operations starts with the facts', text: 'The job opens with the parties, route and charges already filled in.', to: '/features/operations' },
      { screen: 'page-documents', title: 'Documentation stays in order', text: 'Bills of lading, airway bills and customs papers belong to the job.', to: '/platform/documentation' },
      { screen: 'film-profit', title: 'Accounts sees the profit', text: 'Sale and cost are visible before the invoice goes out.', to: '/platform/finance-accounts' },
    ],
    day: {
      title: 'A day at a forwarding company',
      steps: [
        ['Morning', 'Sales converts yesterday’s accepted quotations into jobs.'],
        ['Midday', 'Air, sea and road teams update milestones. Customers see them in the portal.'],
        ['Afternoon', 'Documentation issues papers and follows customs clearance.'],
        ['End of day', 'Accounts invoices finished work and checks what is still unbilled.'],
      ],
    },
    modules: ['air-freight', 'sea-freight', 'documentation', 'tracking', 'finance-accounts', 'reports'],
    faqs: [
      ['Is KingFisher only for large forwarders?', 'No. You can start with the freight modes and departments you have today, and add more later.'],
      ['Does it support several branches?', 'Yes. You can set up companies and branches, and limit staff to the work they handle.'],
      ['Can we keep our accounting software?', 'KingFisher includes full accounts. If you want to keep your current system, tell us which one and we will discuss how the two would work together.'],
      ['How long does it take to start?', 'That depends on your modules, users and existing data. We agree a plan with you after the demo.'],
    ],
  },
  {
    slug: 'logistics-companies',
    name: 'Logistics Companies',
    tagline: 'Freight, road transport and storage on one record.',
    meta: {
      title: 'Logistics Management Software',
      description: 'Logistics software that connects freight jobs, road transport, warehouse stock, vendors and invoicing, so every movement is billed correctly.',
    },
    title: 'Logistics software for freight, transport and storage',
    text: 'Follow goods from arrival to storage to final delivery, and bill every service on the way.',
    screen: 'page-land',
    problem: {
      title: 'Each handover is a chance to lose something',
      text: [
        'Goods arrive by sea, go into storage and leave by truck. If each step has its own system, somebody has to match them by hand before you can send an invoice.',
        'In KingFisher the freight job, warehouse records and road delivery are linked. When the customer asks what happened, the answer is in one place.',
      ],
    },
    answersTitle: 'Connect movement, storage and billing',
    answers: [
      { screen: 'page-land', title: 'Plan road deliveries', text: 'Create road jobs with routes, transporters and proof of delivery.', to: '/platform/land-courier' },
      { screen: 'page-stock', title: 'See what is in storage', text: 'Check quantities by item and location, and how long goods have been held.', to: '/platform/warehouse' },
      { screen: 'film-vendor-jobs', title: 'Give transporters their work', text: 'Partners see the jobs you assign and send their invoices back.', to: '/portals/vendor' },
      { screen: 'film-invoice', title: 'Bill all of it', text: 'Freight, handling, storage and delivery charges come from the same job.', to: '/features/finance' },
    ],
    day: {
      title: 'A day at a logistics company',
      steps: [
        ['Plan', 'Confirm bookings and expected warehouse deliveries.'],
        ['Receive', 'Unload cargo and post the goods receipt.'],
        ['Deliver', 'Assign transporters and record proof of delivery.'],
        ['Settle', 'Check vendor costs and invoice the customer.'],
      ],
    },
    modules: ['warehouse', 'land-courier', 'tracking', 'documentation', 'finance-accounts', 'reports'],
    faqs: [
      ['Can we start with road and warehouse only?', 'Yes. Begin with the modules you need, then add air or sea later.'],
      ['Does it manage our own trucks?', 'It manages transport jobs, drivers and vehicles assigned to a job. It is not a route planning or vehicle maintenance system.'],
      ['Can customers see their shipments?', 'Yes, in the customer portal or on public tracking.'],
      ['Can we charge for storage?', 'Yes. Set your rates and free days, calculate the charge and add it to an invoice.'],
    ],
  },
  {
    slug: 'nvocc-operators',
    name: 'NVOCC Operators',
    tagline: 'Voyages, capacity, house bills and profit for each sailing.',
    meta: {
      title: 'Software for NVOCC Operators',
      description: 'Software for NVOCC operators to plan voyages, fill capacity, build load lists, issue house bills and see the profit on every sailing.',
    },
    title: 'Run every sailing with the full picture',
    text: 'Keep capacity, bookings, cut-off dates, house bills and profit together for each voyage.',
    screen: 'page-voyages',
    problem: {
      title: 'Cut-off day should not depend on three spreadsheets',
      text: [
        'Space is sold in one file, the load list is built in another and house bills are typed somewhere else. The closer the cut-off, the harder it is to know which one is right.',
        'KingFisher organises the work around the voyage. Bookings, containers, documents and costs all belong to the same sailing.',
      ],
    },
    answersTitle: 'Control the voyage from schedule to invoice',
    answers: [
      { screen: 'page-voyage', title: 'Watch dates and capacity', text: 'See cut-offs, slots and voyage profit on one page.', to: '/platform/nvocc' },
      { screen: 'page-bookings', title: 'Fill the space', text: 'Follow each booking, its cargo and its house bill.', to: '/platform/nvocc' },
    ],
    day: {
      title: 'The life of a sailing',
      steps: [
        ['Schedule', 'Open the voyage with ports, dates and capacity.'],
        ['Sell space', 'Take enquiries and confirm bookings.'],
        ['Load', 'Assign cargo to containers and close the load list.'],
        ['Document', 'Issue house bills and send pre-alerts.'],
        ['Settle', 'Invoice bookings and review voyage profit.'],
      ],
    },
    modules: ['nvocc', 'sea-freight', 'documentation', 'finance-accounts', 'reports'],
    faqs: [
      ['Do we also need the Sea Freight module?', 'Only if you also forward shipments for your own customers.'],
      ['Can we issue house bills of lading?', 'Yes. They are created from the booking and job details.'],
      ['Can we manage several trade lanes?', 'Yes. Set up the ports, voyages and tariffs you operate, then compare results by trade lane.'],
      ['Can we see profit before the vessel leaves?', 'Yes, based on the bookings and costs entered up to that point.'],
    ],
  },
  {
    slug: 'customs-brokers',
    name: 'Customs Brokers',
    tagline: 'Clearance files, document checklists and agency invoices.',
    meta: {
      title: 'Customs Broker Software',
      description: 'Customs broker software for clearance files, document checklists, HS codes, holds, duties and agency invoices, with status your clients can see.',
    },
    title: 'Customs broker software that keeps clients informed',
    text: 'Manage each clearance file from first document to release, and let clients see progress for themselves.',
    screen: 'page-customs',
    problem: {
      title: 'Your clients call because they cannot see what you see',
      text: [
        'You already know which file is waiting for a certificate and which one is under examination. The importer does not, so the phone rings.',
        'With KingFisher, the clearance status sits on the shipment. Invited clients can check it in their portal, and your team can spend its time on the files.',
      ],
    },
    answersTitle: 'From missing document to paid invoice',
    answers: [
      { screen: 'page-documents', title: 'Collect the right papers', text: 'Keep client documents with the clearance file and see what is missing.', to: '/platform/documentation' },
      { screen: 'film-shipment', title: 'Show progress', text: 'Clients see the stages of their own shipments, without calling.', to: '/portals/customer' },
    ],
    day: {
      title: 'How a clearance file moves',
      steps: [
        ['Open', 'Record the client, shipment and cargo lines.'],
        ['Prepare', 'Complete the checklist and classify the goods.'],
        ['Declare', 'Enter the declaration and follow any query or hold.'],
        ['Release', 'Record duty payment and customs clearance.'],
        ['Bill', 'Invoice agency fees and amounts paid for the client.'],
      ],
    },
    modules: ['customs', 'documentation', 'tracking', 'finance-accounts', 'reports'],
    faqs: [
      ['Can we use KingFisher if we do not forward freight?', 'Yes. Clearance jobs, documents and invoicing work without freight jobs.'],
      ['Does it connect to our customs system?', 'This varies by country. Tell us where you file, and we will explain what is available before you decide.'],
      ['Are client files kept apart?', 'Yes. Each client sees only their own shipments and documents.'],
      ['Can we limit what our staff can do?', 'Yes. Set access by role, such as broker, documentation or administrator.'],
    ],
  },
  {
    slug: 'cfs-warehouse',
    name: 'CFS & Warehouse Operators',
    tagline: 'Receiving, storage and release linked to freight jobs.',
    meta: {
      title: 'CFS and Freight Warehouse Software',
      description: 'Software for container freight stations and freight warehouses. Record receiving, stock, storage charges and release against the freight job.',
    },
    title: 'Software for container freight stations and warehouses',
    text: 'Record receiving, storage and release against the freight job, so the floor and the office see the same facts.',
    screen: 'page-asn',
    problem: {
      title: 'The cargo is on the floor, but the office does not know',
      text: [
        'A container has been unpacked, yet the freight team is still waiting for the count. The customer wants to know if the goods can be collected.',
        'When receiving is recorded in KingFisher, the job shows it. Quantities, dates and storage charges come from that same record.',
      ],
    },
    answersTitle: 'Keep the warehouse and the job in step',
    answers: [
      { screen: 'page-asn', title: 'Prepare for arrivals', text: 'See expected cargo with its customer and job number.', to: '/platform/warehouse' },
      { screen: 'page-stock', title: 'Check stock at any time', text: 'Find quantities by item, warehouse and storage status.', to: '/platform/warehouse' },
    ],
    day: {
      title: 'A day in the warehouse',
      steps: [
        ['Expect', 'Review the deliveries due today.'],
        ['Receive', 'Unload, check and post goods receipts.'],
        ['Store', 'Move goods to their location and watch free days.'],
        ['Release', 'Create the dispatch order and hand over to transport.'],
      ],
    },
    modules: ['warehouse', 'land-courier', 'tracking', 'documentation', 'finance-accounts'],
    faqs: [
      ['Does it replace a large warehouse management system?', 'It covers freight storage, from receiving to dispatch and charges. For automated storage or complex picking rules, please discuss your needs with us.'],
      ['Can we bill storage?', 'Yes. Storage charges are worked out from your rates and free days.'],
      ['Can we run several locations?', 'Yes. Stock and documents are kept by warehouse.'],
      ['Can we arrange delivery as well?', 'Yes. Released goods can continue on a road or courier job.'],
    ],
  },
  {
    slug: 'importers-exporters',
    name: 'Importers & Exporters',
    tagline: 'See your shipments, documents and invoices with your forwarder.',
    meta: {
      title: 'Importer and Exporter Shipment Portal',
      description: 'When your forwarder uses KingFisher, you can answer quotations, follow shipments, download documents and check invoices in one customer portal.',
    },
    title: 'See your shipments without chasing your forwarder',
    text: 'If your forwarder uses KingFisher, you get one place to answer quotations, follow cargo, download documents and check invoices.',
    screen: 'film-shipment',
    problem: {
      title: 'You should not need your own tracker to follow your own cargo',
      text: [
        'Many importers keep a spreadsheet because updates arrive by email, phone and chat. It is out of date as soon as someone forgets to forward a message.',
        'The KingFisher customer portal shows the status your forwarder is working from. You see your shipments, and nobody else’s.',
      ],
    },
    answersTitle: 'What you can do in the portal',
    answers: [
      { screen: 'film-quote', title: 'Answer a quotation', text: 'Accept it, reject it or suggest a different price.', to: '/portals/customer' },
      { screen: 'film-track', title: 'Check progress', text: 'See the latest milestone, or look up a reference without signing in.', to: '/platform/tracking' },
      { screen: 'film-shipment', title: 'Download documents', text: 'Get the papers your forwarder has shared with you.', to: '/portals/customer' },
      { screen: 'film-pay', title: 'Review and pay invoices', text: 'See what is due. Pay online if your forwarder has turned this on.', to: '/portals/customer' },
    ],
    day: {
      title: 'Your shipment, step by step',
      steps: [
        ['Agree', 'Accept the quotation from your forwarder.'],
        ['Follow', 'Watch the shipment through departure and arrival.'],
        ['Clear', 'See customs progress and any missing documents.'],
        ['Receive', 'Check delivery and settle the invoice.'],
      ],
    },
    modules: ['tracking', 'documentation', 'customs', 'finance-accounts', 'air-freight', 'sea-freight'],
    faqs: [
      ['Can we buy KingFisher as an importer?', 'KingFisher is made for the companies that move freight. As an importer or exporter, you use it through your forwarder’s customer portal.'],
      ['How do we get access?', 'Ask your forwarder to invite you. If they do not use KingFisher yet, you are welcome to introduce us.'],
      ['Can we see customs holds?', 'Yes, when your forwarder or broker manages clearance in KingFisher.'],
      ['Can other customers see our shipments?', 'No. Access is limited to your own company’s records.'],
    ],
  },
  {
    slug: 'transporters',
    name: 'Transporters',
    tagline: 'Clear instructions, proof of delivery and invoices for each trip.',
    meta: {
      title: 'Transport Job Software for Hauliers',
      description: 'Manage transport jobs with clear instructions, delivery milestones, proof of delivery and invoices, as an operator or through a forwarder’s portal.',
    },
    title: 'Every transport job with the instructions attached',
    text: 'See the route, cargo and documents before pickup, confirm delivery and send the invoice against the right job.',
    screen: 'film-vendor-jobs',
    problem: {
      title: 'The trip is finished. The paperwork is not.',
      text: [
        'Instructions come by chat, proof of delivery is a photo on a phone, and the invoice waits while somebody looks for the job number.',
        'KingFisher keeps the trip in one record. Work through your forwarder’s vendor portal, or run KingFisher in your own company.',
      ],
    },
    answersTitle: 'From assignment to payment',
    answers: [
      { screen: 'page-land', title: 'Read the full instruction', text: 'Route, dates, cargo and references are on the job.', to: '/platform/land-courier' },
      { screen: 'film-vendor-invoice', title: 'Send the invoice', text: 'Submit it against the job, so the forwarder can check it.', to: '/portals/vendor' },
      { screen: 'film-vendor-due', title: 'See what is due', text: 'Check amounts and due dates without calling accounts.', to: '/portals/vendor' },
      { screen: 'film-track', title: 'Share progress', text: 'Forwarders and customers see the latest milestone.', to: '/platform/tracking' },
    ],
    day: {
      title: 'How a trip runs',
      steps: [
        ['Accept', 'Review the job and its documents.'],
        ['Collect', 'Confirm pickup.'],
        ['Deliver', 'Record the receiver and proof of delivery.'],
        ['Invoice', 'Send your invoice and follow the payment.'],
      ],
    },
    modules: ['land-courier', 'tracking', 'finance-accounts', 'reports', 'warehouse'],
    faqs: [
      ['Do we need our own KingFisher account?', 'Not if you only work for a forwarder who uses it. They can invite you to their vendor portal. To manage your own customers and accounts, you need your own.'],
      ['Does it track trucks by GPS?', 'No. Progress is recorded as milestones on the job.'],
      ['Can we attach proof of delivery?', 'Yes. It is stored with the job.'],
      ['Can forwarders see our other work?', 'No. Through the vendor portal, each forwarder shares only its own jobs with you.'],
    ],
  },
  {
    slug: 'courier-companies',
    name: 'Courier Companies',
    tagline: 'Consignments, delivery status and billing.',
    meta: {
      title: 'Courier Management Software',
      description: 'Courier management software for consignments, delivery status, proof of delivery, costs and customer invoices, with online tracking by reference.',
    },
    title: 'Courier software that connects delivery and billing',
    text: 'Create consignments, update delivery status and invoice customers without moving data between systems.',
    screen: 'film-track',
    problem: {
      title: 'High volume makes small gaps expensive',
      text: [
        'One missing status or unbilled consignment is easy to fix. A few every day become a week of checking at the end of the month.',
        'KingFisher gives each consignment its own job. Status, proof of delivery and charges stay with it.',
      ],
    },
    answersTitle: 'Keep each consignment under control',
    answers: [
      { screen: 'film-modes', title: 'Work from one list', text: 'See open jobs with status, route and customer.', to: '/features/operations' },
      { screen: 'film-track', title: 'Let customers check status', text: 'They enter a reference and see progress without signing in.', to: '/platform/tracking' },
      { screen: 'film-invoice', title: 'Invoice what was delivered', text: 'Charges on the job become the customer’s invoice.', to: '/features/finance' },
      { screen: 'page-reports', title: 'Find the gaps', text: 'List jobs that are late or have not been invoiced.', to: '/platform/reports' },
    ],
    day: {
      title: 'A day at a courier company',
      steps: [
        ['Accept', 'Create consignments with sender, receiver and service.'],
        ['Dispatch', 'Assign deliveries and update their status.'],
        ['Deliver', 'Save proof of delivery and note any exception.'],
        ['Bill', 'Invoice completed work.'],
      ],
    },
    modules: ['land-courier', 'tracking', 'finance-accounts', 'reports', 'documentation'],
    faqs: [
      ['Is this an app for sending parcels?', 'No. It is a system for companies that run courier services.'],
      ['Can customers track without an account?', 'Yes. They can look up a shipment by its reference.'],
      ['Can we bring in many consignments at once?', 'Tell us how you receive orders today, and we will show you the options in the demo.'],
      ['Does it support several stations?', 'Yes. Branches and staff access can be set up for each location.'],
    ],
  },
]

export const SOLUTION_BY_SLUG = Object.fromEntries(SOLUTIONS.map((s) => [s.slug, s])) as Record<
  string,
  Solution | undefined
>

export function solutionPath(slug: string) {
  return `/solutions/${slug}`
}
