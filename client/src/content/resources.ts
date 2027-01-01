/** Questions and articles. Facts come from the product-intelligence folder. */

export const FAQ_GROUPS: { title: string; items: [question: string, answer: string][] }[] = [
  {
    title: 'About KingFisher',
    items: [
      ['What is KingFisher Technologies?', 'KingFisher Technologies makes freight management software. It covers quotations, jobs, documents, customer and vendor portals, and accounts.'],
      ['Who is it for?', 'Freight forwarders, NVOCCs, customs brokers, warehouse operators, transporters and courier companies.'],
      ['Which freight modes does it support?', 'Air import and export, sea FCL and LCL, NVOCC, road, courier, customs clearance and warehouse. Each has its own type of job.'],
      ['Is there a mobile app?', 'There is no native mobile app. KingFisher runs in the browser.'],
    ],
  },
  {
    title: 'Customers and vendors',
    items: [
      ['Is there a customer portal?', 'Yes. Customers can answer quotations, follow shipments, download permitted documents and view invoices.'],
      ['Is there a vendor portal?', 'Yes. Vendors see the jobs assigned to them, exchange documents and send purchase invoices for your team to review.'],
      ['Can customers track shipments without logging in?', 'Yes. They can look up a shipment by its reference. Your costs and internal notes are never shown.'],
      ['How do customers receive updates?', 'In the portal and by email.'],
    ],
  },
  {
    title: 'Accounts and payments',
    items: [
      ['Does it include accounting?', 'Yes. It includes job costing, invoices, receivables, payables, vouchers, a general ledger and financial reports.'],
      ['Can we keep our current accounting system?', 'Possibly. Tell us which system you use, and we will discuss how the two would work together.'],
      ['How do online payments work?', 'A payment provider handles the checkout. KingFisher records the receipt against the invoice and does not store full card numbers.'],
    ],
  },
  {
    title: 'Access and data',
    items: [
      ['How is our company data kept separate?', 'Every company has its own space. Users must sign in, and they can only reach records their role allows.'],
      ['Can we choose what staff can see?', 'Yes. Set modules, job types and actions by role.'],
      ['Can we start with only part of the system?', 'Yes. Choose the freight modes and modules you need, then add others later.'],
    ],
  },
]

export type Article = {
  slug: string
  title: string
  blurb: string
  sections: [heading: string, text: string][]
}

export const RESOURCE_GUIDES: Article[] = [
  {
    slug: 'quote-to-invoice',
    title: 'From quotation to invoice',
    blurb: 'Follow one shipment through sales, operations, documents and accounts.',
    sections: [
      ['Start with the quotation', 'Sales enters the customer, route, cargo and charges. A colleague can check it before it goes out. The customer then accepts, rejects or makes a counter offer in the portal.'],
      ['Turn it into work', 'An accepted quotation becomes a shipment booking, and then a job for the right freight mode. The parties and charges carry forward, so operations does not enter them again.'],
      ['Move the cargo', 'Operations records milestones, while documentation prepares the papers. If customs clearance or road delivery is needed, those jobs are linked to the same shipment.'],
      ['Send the invoice', 'Accounts creates the invoice from the charges on the job and compares sale with cost. When the customer pays, the receipt is matched to the invoice.'],
    ],
  },
  {
    slug: 'portals-boundaries',
    title: 'What customers and vendors can see',
    blurb: 'A plain guide to portal access and what stays private.',
    sections: [
      ['Customers', 'A customer sees their own quotations, shipments, permitted documents and invoices. They cannot see your costs, gross profit, internal notes or another customer’s records.'],
      ['Vendors', 'A vendor sees the jobs assigned to them, the related documents and their own invoices. They can send an invoice for review, but cannot approve it or post it to your accounts.'],
      ['Your staff', 'Staff use a separate sign-in. What they see depends on their role, including the modules and job types you allow.'],
      ['Public tracking', 'Anyone with a shipment reference can see its progress. Prices, costs and internal notes are left out.'],
    ],
  },
  {
    slug: 'security-basics',
    title: 'Security questions to ask any freight software company',
    blurb: 'Six useful questions, with our own answers.',
    sections: [
      ['Is our data kept apart from other companies?', 'In KingFisher, each company has its own space, and every user must sign in.'],
      ['Can we control access by role?', 'Yes. You choose modules, job types and actions for each role.'],
      ['Who can open our documents?', 'Files are private. You decide which ones customers and vendors can view or download.'],
      ['What does public tracking reveal?', 'Only shipment progress. Costs and internal notes are not shown.'],
      ['Who handles card details?', 'A payment provider does. KingFisher records the receipt and does not store full card numbers.'],
      ['Can we see what users have done?', 'Yes. Important actions and sign-ins are recorded.'],
    ],
  },
]

export const RESOURCE_INSIGHTS: Article[] = [
  {
    slug: 'operating-platform-not-tracker',
    title: 'Why a tracking tool is not enough',
    blurb: 'Tracking tells you where the cargo is. It does not tell you what was agreed, billed or missed.',
    sections: [
      ['Tracking answers one question', 'Customers want to know where their cargo is, and a good tracking page tells them. But your team also needs to know the agreed price, which documents are missing and if the invoice has gone out.'],
      ['The gaps appear between systems', 'If the quotation, tracker and accounts are separate, someone has to copy details from one to the next. That is where charges get lost and dates stop matching.'],
      ['Look for one job record', 'When you compare systems, pick a recent shipment and ask to see it from quotation to payment. Count how many times the same information is typed.'],
    ],
  },
  {
    slug: 'handoffs-that-hold',
    title: 'How to stop losing details between departments',
    blurb: 'Most mistakes happen when work passes from one team to the next. Here is how to reduce them.',
    sections: [
      ['Agree on what must be ready', 'Decide what operations needs before a job can start: parties, route, cargo, agreed charges and any special instruction. Do the same for documentation and accounts.'],
      ['Pass on a record, not a message', 'An email explains the job on the day it was sent. A shared job file stays current when the vessel changes or a charge is added.'],
      ['Make open work visible', 'Give each department a list of jobs waiting for it. Unbilled jobs and missing documents are easier to fix this week than at month end.'],
    ],
  },
  {
    slug: 'honest-security-copy',
    title: 'How to read a software security page',
    blurb: 'Look past the badges and ask what the system does.',
    sections: [
      ['Ask how it works', 'Phrases such as “military-grade” tell you very little. Ask how companies are separated, how roles are set and who can open a document.'],
      ['Ask for evidence', 'If a supplier mentions a certificate, ask for a copy and check what it covers and when it expires.'],
      ['Test it in the demo', 'Ask to see the same shipment as an operations user, a customer and a vendor. The differences on screen will tell you more than a list of claims.'],
    ],
  },
]

/** What is available now, shown on the product updates page. */
export const PRODUCT_AREAS: { title: string; text: string; to: string }[] = [
  { title: 'Freight jobs', text: 'Air, sea, NVOCC, road, courier, customs and warehouse each have their own type of job.', to: '/features/operations' },
  { title: 'Customer portal', text: 'Quotation replies, shipment progress, documents, invoices and online payment.', to: '/portals/customer' },
  { title: 'Vendor portal', text: 'Assigned jobs, documents, purchase invoices and due dates.', to: '/portals/vendor' },
  { title: 'Accounts', text: 'Job costing, receivables, payables, general ledger and financial statements.', to: '/platform/finance-accounts' },
  { title: 'Warehouse', text: 'Expected deliveries, goods receipts, stock, storage charges and dispatch.', to: '/platform/warehouse' },
  { title: 'Reports', text: 'Report groups for operations, sales, documentation, NVOCC and finance.', to: '/platform/reports' },
]
