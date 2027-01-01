import type { CardIcon } from './nav-menu-icons'
import type { ScreenId } from './pages/screens'

export type Pair = [title: string, text: string]
export type ScreenRow = { screen: ScreenId; title: string; text: string }

export type PlatformModule = {
  slug: string
  name: string
  /** One line used in lists and links. */
  tagline: string
  meta: { title: string; description: string }
  title: string
  text: string
  screen: ScreenId
  /** The order and kind of sections, so that the pages do not all look the same. */
  layout: 'panel' | 'rows' | 'cards'
  facts?: Pair[]
  problem?: { title: string; before: string[]; after: string[] }
  steps: { title: string; items: Pair[] }
  panel?: { title: string; text: string; screen: ScreenId; points: Pair[] }
  rows?: { title: string; items: ScreenRow[] }
  cards?: { title: string; items: Pair[] }
  /** What the module is, in one paragraph. */
  intro: { title: string; text: string }
  /** Topics that each open a different screen. */
  explorer: { title: string; text: string; items: ScreenRow[] }
  gallery: { title: string; text?: string; items: ScreenRow[] }
  tools: { title: string; text: string; items: [icon: CardIcon, title: string, text: string][] }
  related: string[]
  faqs: Pair[]
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    slug: 'air-freight',
    name: 'Air Freight',
    tagline: 'Import and export jobs with airway bills, flight milestones and costs.',
    meta: {
      title: 'Air Freight Software for Import and Export',
      description:
        'Run air import and export jobs with house and master airway bills, flight milestones, costing and invoicing in one file. See KingFisher air freight software.',
    },
    title: 'Air freight software for import and export',
    text: 'Airway bills, flight details, milestones and charges stay on one job, from the accepted quotation to proof of delivery.',
    screen: 'film-air',
    layout: 'panel',
    facts: [
      ['Import and export', 'Separate job types, each with its own fields'],
      ['House and master', 'Both airway bills linked to the same shipment'],
      ['Quotation to delivery', 'One record for sales, operations and accounts'],
    ],
    problem: {
      title: 'Answer a status question without opening three tools',
      before: [
        'Airway bill numbers are buried in email threads',
        'Import and export teams keep separate trackers',
        'Customer service has to ask operations for every update',
      ],
      after: [
        'Airway bill numbers sit on the job, where anyone can find them',
        'Both teams work in the same job list',
        'Customer service reads the latest milestone and replies',
      ],
    },
    panel: {
      title: 'Cost, bill and check the margin on the same job',
      text: 'The charges in the quotation carry into the job, so accounts does not type them again.',
      screen: 'page-air-costing',
      points: [
        ['Chargeable weight', 'Recorded on the job and used for the charges.'],
        ['Sale and cost', 'Side by side for every charge line.'],
        ['Pre-alerts', 'Sent from the job when the cargo departs.'],
        ['Invoices', 'Created from the charges already agreed.'],
      ],
    },
    steps: {
      title: 'How an air job runs',
      items: [
        ['Open the job', 'Convert an approved quotation, or create an import or export job directly.'],
        ['Confirm the flight', 'Add the airline, flight number and space confirmation.'],
        ['Issue airway bills', 'Prepare the house and master airway bills from the job details.'],
        ['Update milestones', 'Move from booked to departed, arrived and delivered.'],
        ['Invoice and close', 'Bill the charges, attach proof of delivery and close the job.'],
      ],
    },
    intro: { title: 'What does air freight software do?', text: 'It keeps the booking, airway bills, flight details, cargo weights, documents and charges of an air shipment on one job. Sales, operations and accounts open the same record, so a change made by one team is seen by all of them.' },
    explorer: {
      title: 'One air job, every detail',
      text: 'Choose a topic to see it in the system.',
      items: [
        { screen: 'page-air-documents', title: 'Airway bills and papers', text: 'House and master airway bills, invoices and packing lists stay on the job. You decide which ones the customer can open.' },
        { screen: 'film-modes', title: 'Air jobs in the main list', text: 'Import and export jobs appear beside sea and road, so a supervisor can check the whole day in one place.' },
        { screen: 'page-notifications', title: 'News that needs action', text: 'Approved quotations, new documents and vendor invoices appear as notifications that link to the record.' },
        { screen: 'page-air-invoice', title: 'Invoices from agreed charges', text: 'Freight, security and pickup charges move from the job to the invoice without being typed again.' },
      ],
    },
    gallery: {
      title: 'Keep the customer and the margin in view',
      items: [
        { screen: 'page-air-portal', title: 'Progress the customer can check', text: 'Customers see completed milestones and download the documents you allow.' },
        { screen: 'page-air-profit', title: 'Profit on every charge', text: 'Compare sale and cost line by line before you send the invoice.' },
      ],
    },
    tools: {
      title: 'Small tools for the air desk',
      text: 'They remove the repeated work around each shipment.',
      items: [
        ['layers', 'Airway bill stock', 'Allocate airway bill numbers from your stock and void the ones you cannot use.'],
        ['alert', 'Pre-alerts', 'Tell the destination agent what is coming, with a record that it was sent.'],
        ['scale', 'Weight and volume', 'Work out dimensions, volume and chargeable weight without another website.'],
        ['approve', 'Proof of delivery', 'Record who received the cargo and when, then close the job.'],
      ],
    },
    related: ['documentation', 'tracking', 'customs', 'finance-accounts'],
    faqs: [
      ['Does it cover both import and export?', 'Yes. Each has its own job type, with the fields and milestones that direction needs.'],
      ['Can sales see the status of an air job?', 'Yes. Anyone whose role allows it can open the job and see the same milestones as operations.'],
      ['Does it follow flights automatically?', 'Your team updates the milestones. Live flight positions need a connection to a flight data provider, which we can discuss in the demo.'],
      ['Does it replace the airline portals?', 'No. You still send bookings and airway bills through the channels your airlines use. KingFisher keeps the job, documents and charges together.'],
    ],
  },
  {
    slug: 'sea-freight',
    name: 'Sea Freight',
    tagline: 'FCL and LCL jobs with vessels, containers, bills of lading and cut-offs.',
    meta: {
      title: 'Sea Freight Software for FCL and LCL',
      description:
        'Manage FCL and LCL import and export with containers, bills of lading, cut-off dates, arrival notices and costing on one job. See KingFisher in a demo.',
    },
    title: 'Sea freight software for FCL and LCL',
    text: 'Keep the vessel, containers, bills of lading, cut-off dates and charges on one job that every team can read.',
    screen: 'film-sea',
    layout: 'panel',
    facts: [
      ['Four job types', 'FCL and LCL, each for import and export'],
      ['Container details', 'Numbers, seals, weights and VGM on the job'],
      ['Import and export papers', 'Bills of lading, arrival notices and delivery orders'],
    ],
    problem: {
      title: 'Stop comparing the spreadsheet with the shipping line',
      before: [
        'FCL and LCL shipments live in different sheets',
        'Arrival dates depend on who last checked the line’s website',
        'Draft bills of lading travel separately from the job',
      ],
      after: [
        'FCL and LCL jobs appear in the same list',
        'The current dates sit on the job for everyone to see',
        'Bills of lading are prepared from the job itself',
      ],
    },
    panel: {
      title: 'Every sea job in one list',
      text: 'Filter by status, route or customer and open the job you need.',
      screen: 'film-modes',
      points: [
        ['Cut-off dates', 'Documents, VGM and container yard dates in one place.'],
        ['LCL costs', 'Share consolidation costs between the shipments inside.'],
        ['Customs', 'Track clearance on the job, or open a linked clearance job.'],
        ['Inland delivery', 'Continue by road without starting a new file.'],
      ],
    },
    steps: {
      title: 'How a sea job runs',
      items: [
        ['Open the job', 'Convert an approved quotation, or start from a booking or arrival advice.'],
        ['Add vessel and containers', 'Record ports, voyage, dates, containers, seals and VGM.'],
        ['Prepare documents', 'Issue the bill of lading for export, or the arrival notice for import.'],
        ['Clear and release', 'Follow customs clearance and issue the delivery order.'],
        ['Invoice and close', 'Bill the charges, confirm delivery and the empty return.'],
      ],
    },
    intro: { title: 'What does sea freight software do?', text: 'It gives every ocean shipment one job with its vessel, containers, bills of lading, cut-off dates and charges. FCL and LCL teams work in the same list, and customers can follow progress without calling the office.' },
    explorer: {
      title: 'From booking to empty return',
      text: 'Choose a stage to see it in the system.',
      items: [
        { screen: 'page-containers', title: 'Containers', text: 'Record container numbers, seals, weights and VGM against the job, and follow the status of each one.' },
        { screen: 'page-documents', title: 'Bills of lading and papers', text: 'Keep house and master bills, arrival notices and delivery orders together, with access set for each file.' },
        { screen: 'film-costing', title: 'Ocean and local charges', text: 'Enter sale and cost for freight, terminal, customs and haulage in the same table.' },
        { screen: 'film-stages', title: 'Everything linked', text: 'Open the quotation, shipment, invoices and notes from the job, without searching for the reference.' },
      ],
    },
    gallery: {
      title: 'What happens after the vessel sails',
      text: 'Customers, accounts and managers all need answers. Each finds them in the same job.',
      items: [
        { screen: 'film-track', title: 'Public tracking', text: 'Anyone with the reference can see the route and the latest milestone.' },
        { screen: 'film-shipment', title: 'Customer portal', text: 'Customers download their bill of lading and see what has been completed.' },
        { screen: 'film-invoice', title: 'Sales invoice', text: 'The agreed charges become invoice lines.' },
        { screen: 'film-profit', title: 'Job profit', text: 'Sale, cost and margin are ready before the file is closed.' },
      ],
    },
    tools: {
      title: 'Dates and documents under control',
      text: 'The details that cost money when they are missed.',
      items: [
        ['alert', 'Demurrage alerts', 'See which containers are close to the end of their free time.'],
        ['file', 'Arrival notices', 'Prepare the notice from the job and send it to the consignee.'],
        ['stamp', 'Delivery orders', 'Issue the order once cargo is cleared and charges are settled.'],
        ['layers', 'House and master jobs', 'Link the consignments in a consolidation to their master shipment.'],
      ],
    },
    related: ['nvocc', 'customs', 'documentation', 'tracking'],
    faqs: [
      ['What is the difference between Sea Freight and NVOCC?', 'Sea Freight follows a customer’s shipment. NVOCC follows a voyage that carries many bookings. Companies that do both can use both.'],
      ['Are vessel dates updated automatically?', 'Your team keeps the dates on the job. Live vessel positions need a connection to a vessel data provider, which we can discuss in the demo.'],
      ['Can customers follow their containers?', 'Yes. They see milestones in the customer portal or on the public tracking page.'],
      ['Do sea freight costs reach accounts?', 'Yes. Costs entered on the job are used for purchase invoices, sales invoices and job profit.'],
    ],
  },
  {
    slug: 'nvocc',
    name: 'NVOCC',
    tagline: 'Voyages, bookings, load lists, house bills and voyage profit.',
    meta: {
      title: 'NVOCC Software for Voyages and Bookings',
      description:
        'NVOCC software for voyages, bookings, load lists, house bills of lading and voyage profit. See cut-offs and capacity for each sailing in one place.',
    },
    title: 'NVOCC software built around the voyage',
    text: 'Plan the sailing, fill it with bookings, issue house bills and see the profit while there is still time to act.',
    screen: 'page-voyages',
    layout: 'rows',
    rows: {
      title: 'Everything for one sailing in one place',
      items: [
        { screen: 'page-voyage', title: 'Voyage and cut-offs', text: 'Set the vessel, ports and capacity, with cut-off dates for documents, VGM, container yard and cargo.' },
        { screen: 'page-bookings', title: 'Bookings and load list', text: 'See each shipper, consignee and cargo size against the voyage, then build the load list by container.' },
        { screen: 'film-invoice', title: 'Billing', text: 'Invoice each booking from the charges on its job. Income and costs add up to the profit of the voyage.' },
      ],
    },
    steps: {
      title: 'From schedule to closed voyage',
      items: [
        ['Open the voyage', 'Enter the vessel, ports, dates, capacity and tariffs.'],
        ['Take bookings', 'Record enquiries, confirm bookings and turn them into jobs.'],
        ['Build the load list', 'Assign bookings to containers and follow cargo as it arrives.'],
        ['Issue documents', 'Prepare house bills, pre-alerts and delivery orders.'],
        ['Check the result', 'Review voyage profit, invoice the jobs and close.'],
      ],
    },
    problem: {
      title: 'Know the result before the vessel sails',
      before: [
        'Load lists are kept in one file and house bills in another',
        'Pre-alerts go out late because nobody sees the full voyage',
        'Profit is worked out after the vessel has left',
      ],
      after: [
        'Bookings, load list and house bills belong to the voyage',
        'Cut-off dates are visible to everyone who works on it',
        'Voyage profit changes as bookings and costs are added',
      ],
    },
    intro: { title: 'What does NVOCC software do?', text: 'It organises your work around the sailing. Capacity, enquiries, bookings, containers, house bills and costs belong to a voyage, so you can see how full it is and what it earns before it departs.' },
    explorer: {
      title: 'Run the sailing from one place',
      text: 'Choose a topic to see it in the system.',
      items: [
        { screen: 'page-loadlist', title: 'Load list', text: 'See each booking with its container, seal, weight and loading status.' },
        { screen: 'page-tariffs', title: 'Tariffs', text: 'Keep your rates by route and use them when you price an enquiry.' },
        { screen: 'film-modes', title: 'Jobs', text: 'Confirmed bookings become jobs that sit beside the rest of your freight work.' },
      ],
    },
    gallery: {
      title: 'Close the voyage with the full picture',
      items: [
        { screen: 'page-documents', title: 'House bills and pre-alerts', text: 'Issue house bills from the booking details, then send pre-alerts and delivery orders from the job.' },
        { screen: 'page-reports', title: 'Voyage reports', text: 'Compare use of space and profit by voyage and trade lane.' },
      ],
    },
    tools: {
      title: 'Built for each department in turn',
      text: 'A booking moves from one team to the next with nothing left behind.',
      items: [
        ['people', 'Customer service', 'Records the enquiry and checks what the customer needs.'],
        ['form', 'Sales', 'Prices the booking from your tariffs and sends the offer.'],
        ['container', 'Operations', 'Assigns containers, updates the load list and follows loading.'],
        ['bill', 'Documents and accounts', 'Issue the house bill, confirm payment and close the job.'],
      ],
    },
    related: ['sea-freight', 'documentation', 'finance-accounts', 'reports'],
    faqs: [
      ['Is NVOCC separate from Sea Freight?', 'Yes. NVOCC is organised by voyage. Sea Freight is organised by the customer’s shipment.'],
      ['How is voyage profit worked out?', 'Income and costs recorded on the bookings and jobs of a voyage are added together.'],
      ['Does it set freight rates by demand?', 'No. It holds your tariffs, capacity and voyage profit. It does not change prices automatically.'],
      ['Can agents use it?', 'Agents can be recorded on voyages and jobs. Access for outside parties is agreed during setup.'],
    ],
  },
  {
    slug: 'land-courier',
    name: 'Land & Courier',
    tagline: 'Road and courier jobs from pickup to proof of delivery.',
    meta: {
      title: 'Road Freight and Courier Job Software',
      description:
        'Manage road freight and courier jobs from pickup to proof of delivery, with transporters, border steps and costs on the same file. Book a KingFisher demo.',
    },
    title: 'Road and courier jobs, from pickup to proof of delivery',
    text: 'Give domestic and cross-border movements the same proper job file as your air and sea shipments.',
    screen: 'page-land',
    layout: 'cards',
    steps: {
      title: 'How a road or courier job runs',
      items: [
        ['Create the job', 'Enter the route, parties, cargo and service.'],
        ['Assign the movement', 'Add the transporter, driver and vehicle, or pass it to your transport team.'],
        ['Track the trip', 'Record pickup, transit and border milestones.'],
        ['Confirm delivery', 'Save the receiver’s name, date and proof of delivery, then invoice.'],
      ],
    },
    cards: {
      title: 'What each job holds',
      items: [
        ['Route and dates', 'Collection point, destination, planned dates and progress.'],
        ['Transporter details', 'Haulier, driver, vehicle and trailer.'],
        ['Border information', 'Declaration, HS code and cargo value for cross-border trips.'],
        ['Costs and charges', 'Haulage costs and customer charges, ready for accounts.'],
      ],
    },
    panel: {
      title: 'Transporters see the jobs you assign to them',
      text: 'Hauliers sign in to their own portal, so instructions do not get lost in chat messages.',
      screen: 'film-vendor-jobs',
      points: [
        ['Assigned jobs', 'Only the work you have given them.'],
        ['Documents', 'The papers needed for the trip.'],
        ['Purchase invoices', 'Sent in for your team to check.'],
        ['Payments', 'Due dates and status in one view.'],
      ],
    },
    intro: { title: 'What is a road and courier job?', text: 'It is one file for a movement by truck or courier: the route, transporter, driver, vehicle, cargo, papers, charges and proof of delivery. It can stand alone or continue an air or sea shipment.' },
    explorer: {
      title: 'Follow the trip from the office',
      text: 'Choose a topic to see it in the system.',
      items: [
        { screen: 'page-land-documents', title: 'Trip papers', text: 'Keep the consignment note, invoice and proof of delivery on the job, and share them with the transporter.' },
        { screen: 'page-land-costing', title: 'Haulage costs', text: 'Record the truck, border and handling charges beside what the customer pays.' },
        { screen: 'film-modes', title: 'All movements in one list', text: 'Road and courier jobs appear with your air and sea work, with the same filters.' },
      ],
    },
    gallery: {
      title: 'Work with transporters without the phone calls',
      items: [
        { screen: 'film-vendor-invoice', title: 'Invoices sent to you directly', text: 'The transporter enters the amount and attaches the invoice. Your team checks it before it reaches accounts.' },
        { screen: 'film-vendor-due', title: 'Payments they can check', text: 'Transporters see what is due and when, so they do not need to ask your accounts team.' },
      ],
    },
    tools: {
      title: 'Details that keep a trip moving',
      text: 'Each one is recorded on the job.',
      items: [
        ['truck', 'Driver and vehicle', 'Save the driver, vehicle and trailer used for the trip.'],
        ['map', 'Border milestones', 'Mark when the truck reaches the border and when it is cleared.'],
        ['list', 'Transport requests', 'Pass a job to your transport team and follow it from assigned to delivered.'],
        ['approve', 'Proof of delivery', 'Keep the receiver, date, remarks and signed document.'],
      ],
    },
    related: ['tracking', 'warehouse', 'documentation', 'finance-accounts'],
    faqs: [
      ['Is this fleet management software?', 'No. It manages transport jobs. It does not plan routes, track vehicles by GPS or handle vehicle maintenance.'],
      ['Are road freight and courier separate?', 'They are separate job types that work in the same way, with fields suited to trucks or consignments.'],
      ['Can we use outside transporters?', 'Yes. Record them as vendors, attach their costs to the job and give them access to the vendor portal.'],
      ['Is proof of delivery stored?', 'Yes. The delivery details and document are kept on the job.'],
    ],
  },
  {
    slug: 'customs',
    name: 'Customs Clearance',
    tagline: 'Checklists, declarations, duties, holds and release.',
    meta: {
      title: 'Customs Clearance Software',
      description:
        'Manage customs clearance jobs with document checklists, HS codes, declarations, duties, holds and release status that your whole team can see.',
    },
    title: 'Customs clearance your whole team can follow',
    text: 'Track documents, declarations, duties, examinations and release on the shipment, not in a private spreadsheet.',
    screen: 'page-customs',
    layout: 'panel',
    facts: [
      ['Linked or on its own', 'Attach clearance to a freight job or run it alone'],
      ['HS codes by line', 'Classify each cargo line before you declare'],
      ['Holds in view', 'Operations and customer service see them too'],
    ],
    problem: {
      title: 'Find out about a hold before the customer does',
      before: [
        'Only the broker knows the clearance status',
        'Operations hears about a hold when the customer calls',
        'Documents are requested twice because versions differ',
      ],
      after: [
        'Each stage of clearance is visible on the job',
        'Queries, holds and examinations are recorded as they happen',
        'The checklist shows which documents are still missing',
      ],
    },
    panel: {
      title: 'Clearance papers stay with the shipment',
      text: 'Upload each document once, then decide who is allowed to see it.',
      screen: 'page-customs-documents',
      points: [
        ['Document checklist', 'See what has arrived and what is missing.'],
        ['Declaration details', 'Prepared from the cargo lines and HS codes.'],
        ['Duties', 'Request payment and record when duty is paid.'],
        ['Agency invoice', 'Bill your clearance fees from the job.'],
      ],
    },
    steps: {
      title: 'How a clearance job runs',
      items: [
        ['Open the file', 'Create a clearance job or start from a freight job.'],
        ['Collect documents', 'Complete the checklist and classify the goods.'],
        ['Declare', 'Prepare the declaration and record its reference.'],
        ['Resolve and pay', 'Handle queries, examinations and duty payment.'],
        ['Release and bill', 'Record clearance, issue the delivery order and invoice.'],
      ],
    },
    intro: { title: 'What does customs clearance software do?', text: 'It turns each clearance into a job with a clear list of documents, cargo lines, HS codes, duties and stages. Everyone can see what is finished, what is missing and what customs has asked for.' },
    explorer: {
      title: 'See where each clearance stands',
      text: 'Choose a topic to see it in the system.',
      items: [
        { screen: 'page-documents', title: 'Documents by shipment', text: 'Check which papers have arrived and choose who can open them.' },
        { screen: 'film-modes', title: 'Clearance beside freight', text: 'Clearance jobs appear in the same list as the air, sea and road jobs they support.' },
        { screen: 'page-notifications', title: 'Changes that need a reply', text: 'New documents and updates appear as notifications, so a query is not left in one inbox.' },
      ],
    },
    gallery: {
      title: 'Keep the importer informed',
      items: [
        { screen: 'film-shipment', title: 'Progress in the portal', text: 'Invited customers follow their own shipment and download permitted documents.' },
        { screen: 'page-users', title: 'Access by role', text: 'Give declarants, operations and accounts the parts of the job they need.' },
      ],
    },
    tools: {
      title: 'Who does what on a clearance job',
      text: 'One job, with a clear part for each team.',
      items: [
        ['form', 'Sales', 'Quotes the agency fee and records the customer’s acceptance.'],
        ['stamp', 'Operations', 'Completes the checklist, classifies the goods and handles queries.'],
        ['money', 'Accounts', 'Requests duty payment and records when it is paid.'],
        ['people', 'Customer', 'Provides documents and follows progress through the portal.'],
      ],
    },
    related: ['documentation', 'sea-freight', 'air-freight', 'tracking'],
    faqs: [
      ['Does KingFisher submit declarations to customs?', 'KingFisher manages the clearance work and its status. Direct submission depends on the customs system in your country and needs its own connection, so please raise it in the demo.'],
      ['Can a customs broker use it without freight jobs?', 'Yes. Clearance jobs can run on their own, with documents and invoicing.'],
      ['Can customers see clearance progress?', 'Yes. Customers you invite can follow the clearance of their own shipments in the portal.'],
      ['Does it work for air and sea?', 'Yes. Clearance can be linked to a job in any freight mode.'],
    ],
  },
  {
    slug: 'documentation',
    name: 'Documentation',
    tagline: 'Bills of lading, airway bills, pre-alerts and shipment papers.',
    meta: {
      title: 'Freight Documentation Software',
      description:
        'Create bills of lading, airway bills, arrival notices and delivery orders from the job, store shipment papers and control who can open them.',
    },
    title: 'Freight documents created from the job',
    text: 'Use the details you have already entered to prepare shipment papers, then share them with the right people.',
    screen: 'page-documents',
    layout: 'rows',
    rows: {
      title: 'One set of papers for every shipment',
      items: [
        { screen: 'film-sea', title: 'Prepare', text: 'Create bills of lading, airway bills, arrival notices, delivery orders, packing lists and labels from the job details.' },
        { screen: 'page-air-documents', title: 'Control access', text: 'Choose for each file whether customers and vendors can see it, and whether they can download it.' },
        { screen: 'film-shipment', title: 'Share', text: 'Customers download permitted documents from their own portal, so nobody has to resend attachments.' },
      ],
    },
    steps: {
      title: 'How documents move with the job',
      items: [
        ['Open the job', 'Find every file for the shipment in one place.'],
        ['Create the papers', 'Generate the documents that freight mode needs.'],
        ['Send pre-alerts', 'Notify your agent and record that it was sent.'],
        ['Correct if needed', 'Update a delivery order or bill of lading, even on a closed job.'],
      ],
    },
    problem: {
      title: 'Send the right version the first time',
      before: [
        'Files are spread across email, desktops and chat',
        'An old draft reaches the shipping line or customer',
        'Nobody knows which papers are missing before cut-off',
      ],
      after: [
        'Every file is attached to the shipment it belongs to',
        'Documents are created from the current job details',
        'The job shows what has been uploaded',
      ],
    },
    intro: { title: 'What is freight documentation software?', text: 'It creates shipment papers from details already on the job, then stores them with the shipment. Your team corrects a name or weight once, and the next document uses the corrected information.' },
    explorer: {
      title: 'The right papers for each kind of job',
      text: 'Choose a type to see it in the system.',
      items: [
        { screen: 'page-customs-documents', title: 'Customs papers', text: 'Prepare the entry pack and keep the invoice, packing list and certificates beside it.' },
        { screen: 'page-land-documents', title: 'Road papers', text: 'Keep the consignment note and signed proof of delivery together.' },
        { screen: 'film-stages', title: 'Find them from the job', text: 'Open documents, bills of lading, notes and invoices from the same set of buttons.' },
      ],
    },
    gallery: {
      title: 'Share files without losing control',
      items: [
        { screen: 'film-vendor-jobs', title: 'Vendors see only their jobs', text: 'A transporter opens the papers for the work you assigned and nothing else.' },
        { screen: 'page-users', title: 'Your staff see what their role allows', text: 'Set who can prepare, edit and release documents.' },
      ],
    },
    tools: {
      title: 'Less repeated work for the documents desk',
      text: 'Update many jobs at once when the change is the same.',
      items: [
        ['layers', 'Bulk updates', 'Upload container numbers or transport charges for several jobs together.'],
        ['form', 'Charge templates', 'Apply a standard set of charges instead of entering each line.'],
        ['alert', 'Pre-alerts', 'Send shipment details to the agent and keep proof on the job.'],
        ['secure', 'Private storage', 'Files open only for signed-in users who have permission.'],
      ],
    },
    related: ['air-freight', 'sea-freight', 'nvocc', 'customs'],
    faqs: [
      ['Which documents can we create?', 'House and master airway bills and bills of lading, arrival notices, delivery orders, packing lists, commercial invoices and labels, among others. Bring your own formats to the demo.'],
      ['Can customers download documents?', 'Yes, but only the files you allow for their own shipments.'],
      ['Does it send data electronically to customs or shipping lines?', 'Some regional data formats are supported. Live submission varies by country and needs its own setup, so tell us which you use.'],
      ['Who can edit a draft?', 'Only staff whose role allows it.'],
    ],
  },
  {
    slug: 'warehouse',
    name: 'Warehouse',
    tagline: 'Receiving, stock, storage charges and dispatch linked to freight jobs.',
    meta: {
      title: 'Freight Warehouse Software',
      description:
        'Receive cargo, track stock and storage, dispatch goods and bill storage charges, all linked to the freight job. Warehouse software for forwarders and CFS.',
    },
    title: 'Warehouse work linked to the freight job',
    text: 'Record what arrives, where it is stored and when it leaves, so the warehouse and the freight desk agree.',
    screen: 'page-warehouse',
    layout: 'rows',
    rows: {
      title: 'From the gate to the outgoing truck',
      items: [
        { screen: 'page-asn', title: 'Expect and receive', text: 'Enter expected deliveries, record unloading, and create the goods receipt when the cargo is checked.' },
        { screen: 'page-stock', title: 'Know what you hold', text: 'See quantities by item and location, along with movements, low stock and how long goods have been stored.' },
        { screen: 'film-costing', title: 'Charge for it', text: 'Work out storage charges from your rates and free days, then bill them with the rest of the job.' },
      ],
    },
    steps: {
      title: 'How cargo moves through',
      items: [
        ['Announce', 'Create a notice for the cargo you expect.'],
        ['Receive', 'Unload, check and post the goods receipt.'],
        ['Store', 'Hold stock by lot and move it between locations.'],
        ['Dispatch', 'Create the dispatch order and release the goods for delivery.'],
      ],
    },
    problem: {
      title: 'One count for the warehouse and the office',
      before: [
        'Warehouse notes never reach the job',
        'The floor and the office disagree on quantities',
        'Storage disputes start without a clear timeline',
      ],
      after: [
        'Receipts and dispatches carry the job number',
        'Both teams read the same stock record',
        'Dates in and out support every storage charge',
      ],
    },
    intro: { title: 'What does freight warehouse software do?', text: 'It records cargo from arrival to dispatch and connects it to the freight job. The office sees what has been received, the warehouse sees what must leave, and accounts can bill storage from the same dates.' },
    explorer: {
      title: 'Every movement leaves a record',
      text: 'Choose a step to see it in the system.',
      items: [
        { screen: 'page-receipts', title: 'Goods receipts', text: 'Each receipt shows the customer, warehouse and freight job behind the cargo.' },
        { screen: 'page-dispatch', title: 'Dispatch orders', text: 'Release goods against an order, so nothing leaves without a record.' },
        { screen: 'page-storage', title: 'Storage charges', text: 'Choose the customer and period, enter the free days and daily rate, and create a draft invoice.' },
        { screen: 'film-modes', title: 'The freight jobs behind the cargo', text: 'Open the air, sea or road job to see where the goods came from and where they go next.' },
      ],
    },
    gallery: {
      title: 'Connect the warehouse to the rest of the shipment',
      items: [
        { screen: 'page-land', title: 'Continue by road', text: 'Create the delivery job with the same customer and cargo details.' },
        { screen: 'film-invoice', title: 'Bill in one invoice', text: 'Add storage and handling to the freight charges the customer already expects.' },
      ],
    },
    tools: {
      title: 'Tools for the warehouse floor',
      text: 'Simple checks that prevent long discussions later.',
      items: [
        ['box', 'Lots and locations', 'Know which lot arrived first and where it is stored.'],
        ['alert', 'Low stock', 'See items that have fallen below the level you set.'],
        ['store', 'Transfers', 'Move stock between locations with a record of both sides.'],
        ['money', 'Free days and rates', 'Set the free period and storage rate, then calculate the charge.'],
      ],
    },
    related: ['land-courier', 'tracking', 'sea-freight', 'finance-accounts'],
    faqs: [
      ['Is this a full warehouse management system?', 'It covers receiving, stock, storage charges and dispatch for freight cargo. If you need automated storage rules or robotics, discuss it with us first.'],
      ['Can container freight stations use it?', 'Yes, for receiving, consolidation, unpacking and release linked to LCL jobs.'],
      ['Can we manage more than one warehouse?', 'Yes. Stock and documents are recorded by warehouse.'],
      ['Can customers see goods leaving?', 'Customers can receive the delivery note through the portal when you turn that on.'],
    ],
  },
  {
    slug: 'general-trading',
    name: 'General Trading',
    tagline: 'Turn quote requests from a trading website into freight quotations and jobs.',
    meta: {
      title: 'Trading Quote Request Integration',
      description:
        'Bring quote requests from your trading website into KingFisher, turn them into freight quotations, and convert approved quotations into jobs.',
    },
    title: 'Turn trading requests into freight jobs',
    text: 'This connection brings quote requests from your trading website into KingFisher, so your freight team can price and move the goods.',
    screen: 'film-quote',
    layout: 'cards',
    steps: {
      title: 'How the connection works',
      items: [
        ['Connect the website', 'An administrator turns on the quote request connection.'],
        ['Receive requests', 'New requests from the website arrive in KingFisher.'],
        ['Prepare a quotation', 'Your team adds the freight services and prices.'],
        ['Convert to a job', 'After approval, open the air, sea or road job.'],
      ],
    },
    cards: {
      title: 'What your team gains',
      items: [
        ['No retyping', 'The request becomes the start of a quotation.'],
        ['One quotation process', 'Trading requests follow the same checks as other quotations.'],
        ['Any freight mode', 'Convert to the type of job the shipment needs.'],
        ['Normal billing', 'Documents, tracking and invoices work as on any other job.'],
      ],
    },
    panel: {
      title: 'See where each request ended up',
      text: 'The job keeps the link back through the quotation, so sales and operations can follow the full history.',
      screen: 'film-stages',
      points: [
        ['Request', 'What the customer asked for.'],
        ['Quotation', 'What you offered, and the reply.'],
        ['Job', 'How the shipment is progressing.'],
        ['Invoice', 'What was billed at the end.'],
      ],
    },
    intro: { title: 'What does the trading connection do?', text: 'It moves a quote request from your trading website into KingFisher. Your freight team adds services and prices, the customer replies, and the approved quotation becomes a job. Your trading software stays as it is.' },
    explorer: {
      title: 'After the request arrives',
      text: 'Choose a stage to see it in the system.',
      items: [
        { screen: 'film-modes', title: 'The job', text: 'An approved quotation becomes an air, sea or road job in the normal list.' },
        { screen: 'page-documents', title: 'The documents', text: 'Invoices, packing lists and transport papers are stored on that job.' },
        { screen: 'film-invoice', title: 'The invoice', text: 'The prices the customer accepted become the lines of the sales invoice.' },
      ],
    },
    gallery: {
      title: 'Keep the buyer and your managers informed',
      items: [
        { screen: 'film-shipment', title: 'Progress for the buyer', text: 'The customer follows the shipment and downloads documents in the portal.' },
        { screen: 'film-profit', title: 'Results for your team', text: 'See what the freight on each trading request earned.' },
      ],
    },
    tools: {
      title: 'What stays the same',
      text: 'The connection adds a new source of work. It does not add a new way of working.',
      items: [
        ['people', 'Customer records', 'Requests use the same customer list as the rest of your freight work.'],
        ['approve', 'Approval', 'A colleague can check the quotation before it is sent.'],
        ['role', 'Access', 'Only staff with permission can handle requests.'],
        ['chart', 'Reports', 'Quotations from trading requests appear in your sales reports.'],
      ],
    },
    related: ['documentation', 'sea-freight', 'air-freight', 'finance-accounts'],
    faqs: [
      ['Is this a trading or inventory system?', 'No. It does not manage buying, selling or product stock. It connects trading requests to your freight work.'],
      ['Do we have to replace our trading software?', 'No. Keep it, and use KingFisher for the freight side.'],
      ['Which websites can it connect to?', 'This depends on how your site is built. Tell us about it when you book a demo, and we will confirm what is possible.'],
      ['Who is it for?', 'Forwarders and trading groups that receive quote requests online and arrange the freight themselves.'],
    ],
  },
  {
    slug: 'tracking',
    name: 'Shipment Tracking',
    tagline: 'One status for operations, customer service and customers.',
    meta: {
      title: 'Shipment Tracking Software',
      description:
        'Update a milestone once and share it with your team, the customer portal and a public tracking page. Shipment tracking for air, sea, road and courier.',
    },
    title: 'One shipment status for everyone',
    text: 'Operations updates the job once. Customer service, the customer portal and your public tracking page show the same progress.',
    screen: 'film-track',
    layout: 'rows',
    rows: {
      title: 'The same update in three places',
      items: [
        { screen: 'film-stages', title: 'On the job', text: 'Staff see milestones, dates and the history of the shipment, whichever freight mode it uses.' },
        { screen: 'film-shipment', title: 'In the customer portal', text: 'Customers sign in to see progress, documents and invoices for their own shipments.' },
        { screen: 'page-track', title: 'On public tracking', text: 'Anyone with the reference can check progress without signing in. Costs and internal notes are never shown.' },
      ],
    },
    steps: {
      title: 'From departure to delivery',
      items: [
        ['Set the milestones', 'Each freight mode has its own list.'],
        ['Record progress', 'Update the job as cargo moves.'],
        ['Share it', 'The portal and tracking page show the new status.'],
        ['Confirm delivery', 'Add proof of delivery and close the job.'],
      ],
    },
    problem: {
      title: 'Give one answer to “where is my shipment?”',
      before: [
        'Customer service calls operations, and operations calls the agent',
        'Customers hear different arrival dates from different people',
        'Delays are noticed only when a delivery fails',
      ],
      after: [
        'The latest status is on the job for every team',
        'Customers read the same dates as your staff',
        'Delayed jobs appear in operations reports',
      ],
    },
    intro: { title: 'What is shipment tracking software?', text: 'It records each milestone of a shipment and shows the same status to your staff and customers. When operations updates the job, customer service and the customer see the change without another email.' },
    explorer: {
      title: 'Notice problems before the customer does',
      text: 'Choose a topic to see it in the system.',
      items: [
        { screen: 'film-modes', title: 'The whole list at once', text: 'See the route, dates and freight mode of every active job, then open the one that needs attention.' },
        { screen: 'page-notifications', title: 'Notifications', text: 'Departures, new documents and approvals appear for the people who need them.' },
        { screen: 'page-reports', title: 'Exception reports', text: 'List delayed jobs and deliveries that have not been invoiced.' },
      ],
    },
    gallery: {
      title: 'The same tracking for every mode',
      items: [
        { screen: 'page-air-portal', title: 'Air shipments', text: 'From acceptance at the airport to departure, arrival and delivery.' },
        { screen: 'page-land', title: 'Road shipments', text: 'From pickup to the border and the final address.' },
      ],
    },
    tools: {
      title: 'Ways to look up a shipment',
      text: 'Customers can use the number they already have.',
      items: [
        ['list', 'Job number', 'The reference on your quotation, invoice or email.'],
        ['file', 'Bill of lading or airway bill', 'The transport document number.'],
        ['container', 'Container number', 'Useful for importers who follow several boxes.'],
        ['map', 'A box on your website', 'Add the tracking box so visitors can search from your own pages.'],
      ],
    },
    related: ['air-freight', 'sea-freight', 'land-courier', 'documentation'],
    faqs: [
      ['Is this GPS tracking?', 'No. It tracks shipment milestones. It does not follow vehicles by satellite.'],
      ['Can vessels and flights appear on a map?', 'Yes, when map and position data providers are connected to your account.'],
      ['Can we put tracking on our own website?', 'Yes. There is a tracking page and a tracking box you can add to your site.'],
      ['Who can update a milestone?', 'Staff whose role allows it, usually the operations team.'],
    ],
  },
  {
    slug: 'finance-accounts',
    name: 'Finance & Accounts',
    tagline: 'Job costing, invoices, receivables, payables and the general ledger.',
    meta: {
      title: 'Freight Accounting Software',
      description:
        'Freight accounting software with job costing, sales and purchase invoices, receivables, payables, general ledger and financial statements in one system.',
    },
    title: 'Freight accounting that starts with the job',
    text: 'Charges go from the job to the invoice and into the ledger, so accounts does not rebuild the numbers at month end.',
    screen: 'film-profit',
    layout: 'panel',
    facts: [
      ['Job profit', 'Sale, cost and margin on every charge'],
      ['Receivables and payables', 'Open balances with the shipments behind them'],
      ['General ledger', 'Vouchers, statements and VAT reports'],
    ],
    problem: {
      title: 'Trust the profit before you send the invoice',
      before: [
        'Costs are copied from operations sheets into accounts',
        'Invoices wait while people check the job profit',
        'Nobody is sure which shipment an invoice belongs to',
      ],
      after: [
        'Operations and accounts use the same charges',
        'Profit is visible while the job is still open',
        'Every invoice carries its job number',
      ],
    },
    panel: {
      title: 'The accounts you need to run the company',
      text: 'Freight billing and company accounting work from the same records.',
      screen: 'film-accounts',
      points: [
        ['Invoices', 'Sales and purchase invoices, credit notes and debit notes.'],
        ['Payments', 'Receipts, payments, cheques and bank reconciliation.'],
        ['Ageing', 'See who owes you, whom you owe, and for how long.'],
        ['Statements', 'Trial balance, profit and loss, balance sheet and cash flow.'],
      ],
    },
    steps: {
      title: 'From charge to statement',
      items: [
        ['Cost the job', 'Enter sale and cost for each charge.'],
        ['Send the invoice', 'Create it from the job and send the PDF.'],
        ['Check vendor bills', 'Review purchase invoices sent in by vendors.'],
        ['Record payments', 'Match receipts and payments to open invoices.'],
        ['Report', 'Produce statements from the posted entries.'],
      ],
    },
    intro: { title: 'What is freight accounting software?', text: 'It connects the charges on each shipment to invoices, payments and the general ledger. Accounts can explain every figure by opening the job behind it, and management can see profit without waiting for month end.' },
    explorer: {
      title: 'Follow one charge through accounts',
      text: 'Choose a stage to see it in the system.',
      items: [
        { screen: 'film-costing', title: 'Cost the job', text: 'Operations enters what you sell and what you pay for each charge.' },
        { screen: 'film-invoice', title: 'Invoice the customer', text: 'The sale lines become an invoice that carries the job number.' },
        { screen: 'film-vendor-invoice', title: 'Receive the vendor’s bill', text: 'Vendors can send purchase invoices through their portal for your team to check.' },
        { screen: 'page-reports', title: 'Report the result', text: 'Finance and management reports use the entries already posted.' },
      ],
    },
    gallery: {
      title: 'Get paid, and pay on time',
      items: [
        { screen: 'film-pay', title: 'Customers see what they owe', text: 'They open the invoice in the portal, download the PDF and pay online when you turn that on.' },
        { screen: 'film-vendor-due', title: 'Vendors see what is due', text: 'They check due dates themselves, so fewer payment questions reach your team.' },
      ],
    },
    tools: {
      title: 'The daily work of a finance team',
      text: 'Included with the ledger, not kept in separate files.',
      items: [
        ['scale', 'Bank reconciliation', 'Match the bank statement to your posted entries.'],
        ['bill', 'Credit and debit notes', 'Correct an invoice without deleting its history.'],
        ['alert', 'Post-dated cheques', 'See which cheques are due and when.'],
        ['company', 'Companies and branches', 'Keep separate entities under one account.'],
      ],
    },
    related: ['reports', 'air-freight', 'sea-freight', 'nvocc'],
    faqs: [
      ['Does it replace our accounting system?', 'It can. KingFisher includes a general ledger, receivables, payables and financial statements. If you want to keep your current system, bring that to the demo.'],
      ['Does it handle several currencies?', 'Yes. Charges can be entered in the currencies you set up, with an exchange rate.'],
      ['Can customers pay online?', 'Yes, when you turn it on. A payment provider handles the checkout, and KingFisher records the receipt. It does not store full card numbers.'],
      ['Who can approve an invoice?', 'You decide by role. Vendors can send invoices, but only your staff can approve and post them.'],
    ],
  },
  {
    slug: 'reports',
    name: 'Reports & Analytics',
    tagline: 'Operations, sales, finance and management reports from live records.',
    meta: {
      title: 'Freight Reporting and Analytics Software',
      description:
        'Freight reports on jobs, sales, voyages, receivables and profit, produced from the records your teams already keep. See KingFisher reporting in a demo.',
    },
    title: 'Freight reports from the work already recorded',
    text: 'See job profit, unbilled work, sales and account balances without combining spreadsheets from each department.',
    screen: 'page-reports',
    layout: 'cards',
    steps: {
      title: 'How to run a report',
      items: [
        ['Choose a report', 'Browse by department or by document type.'],
        ['Set the filters', 'Pick dates, branch, customer or freight mode where the report allows it.'],
        ['Check the figures', 'The data comes from your current jobs and invoices.'],
        ['Share it', 'Print, export or save it for next time.'],
      ],
    },
    cards: {
      title: 'Reports for each team',
      items: [
        ['Operations', 'Job lists, exceptions, closed jobs and deliveries not yet invoiced.'],
        ['Sales', 'Enquiries, quotations won and lost, and follow-ups.'],
        ['NVOCC', 'Voyage lists, use of capacity and profit by trade lane.'],
        ['Finance', 'Ageing, trial balance, profit and loss, balance sheet and VAT.'],
      ],
    },
    panel: {
      title: 'Start with the profit on each job',
      text: 'Company totals are more useful when you can see the shipments behind them.',
      screen: 'film-profit',
      points: [
        ['By charge', 'Find the line that lost money.'],
        ['By job', 'Compare sale, cost and gross profit.'],
        ['By customer', 'See which accounts bring in the profit.'],
        ['By trade lane', 'Compare the routes you sell.'],
      ],
    },
    intro: { title: 'What is freight reporting software?', text: 'It turns jobs, quotations, invoices and voyages into reports without copying data between spreadsheets. Because the figures come from working records, a manager can move from a total to the shipment behind it.' },
    explorer: {
      title: 'Questions a report can answer',
      text: 'Choose a question to see where the answer comes from.',
      items: [
        { screen: 'film-accounts', title: 'Who owes us money?', text: 'Ageing and open item reports show the balance for each customer and vendor.' },
        { screen: 'film-modes', title: 'Which jobs need attention?', text: 'Operations lists show active, delayed and unbilled work.' },
        { screen: 'page-voyages', title: 'Which sailings are worth running?', text: 'NVOCC reports compare space used and profit by voyage.' },
        { screen: 'page-stock', title: 'What is in the warehouse?', text: 'Stock reports show quantities by item and location.' },
      ],
    },
    gallery: {
      title: 'Give each manager the right view',
      items: [
        { screen: 'page-users', title: 'Access by role', text: 'Sales can see its pipeline, while profit and account balances stay with the people you choose.' },
        { screen: 'film-costing', title: 'Figures you can check', text: 'Open the job costing when a number in a report looks wrong.' },
      ],
    },
    tools: {
      title: 'Make reports easier to use every week',
      text: 'Spend the meeting on decisions, not on finding the file.',
      items: [
        ['list', 'Report catalogue', 'Browse reports by department and document type.'],
        ['approve', 'Saved reports', 'Keep the filters you use often.'],
        ['chart', 'Management dashboard', 'See profitability and operations figures together.'],
        ['files', 'Export and print', 'Send the result to people who do not use the system.'],
      ],
    },
    related: ['finance-accounts', 'tracking', 'air-freight', 'sea-freight'],
    faqs: [
      ['Are the reports up to date?', 'They use the jobs, invoices and entries recorded at the time you run them.'],
      ['Can we export reports?', 'Yes. You can print reports or export them.'],
      ['Is every report included?', 'Available reports depend on the modules you use. Tell us which ones you rely on, and we will show them in the demo.'],
      ['Can we limit who sees profit?', 'Yes. Access to reports and margins follows each person’s role.'],
    ],
  },
]

export const PLATFORM_MODULE_BY_SLUG = Object.fromEntries(
  PLATFORM_MODULES.map((m) => [m.slug, m]),
) as Record<string, PlatformModule | undefined>

export function modulePath(slug: string) {
  return `/platform/${slug}`
}
