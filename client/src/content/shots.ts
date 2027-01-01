import type { ScreenId } from './pages/screens'

/**
 * Simplified, animated versions of real KingFisher screens. Labels, statuses
 * and sample records are taken from the screens in design-assets/screens.
 * Do not add a field, button or status the product does not have.
 */
export type Tone = 'ok' | 'info' | 'warn' | 'mute'
/** `was` is shown first and then changes to `s`. */
export type Chip = { s: string; tone: Tone; was?: string }
export type Cell = string | Chip
export type IconName =
  | 'air' | 'sea' | 'road' | 'box' | 'file' | 'invoice' | 'check' | 'bell' | 'user' | 'pay' | 'chart' | 'bank' | 'clock' | 'gear' | 'out' | 'in' | 'store' | 'calc' | 'sales' | 'stamp'

export type Block =
  | { k: 'table'; cols: string[]; w: number[]; rows: Cell[][]; /** columns kept on phones */ keep: number[]; foot?: [string, string] }
  | { k: 'fields'; items: [string, string][]; hot?: number[] }
  | { k: 'stages'; items: string[] }
  | { k: 'miles'; items: [string, string][]; next?: string }
  | { k: 'tabs'; items: string[]; on: number }
  | { k: 'docs'; items: [name: string, note: string, access: Chip][] }
  | { k: 'stats'; items: [string, string][] }
  | { k: 'margin'; items: [charge: string, sale: number, cost: number][] }
  | { k: 'list'; items: [IconName, string, string, Chip?][] }
  | { k: 'form'; items: [string, string][] }
  | { k: 'act'; title: string; text: string; button: string; done: string; other?: string }
  | { k: 'tiles'; items: [IconName, string, string][]; on: number }
  | { k: 'map' }

export type Shot = {
  /** Where the screen belongs: the staff system or a portal. */
  place: string
  title: string
  chip?: Chip
  body: Block[]
  /** A small card in front of the window: the result of what just happened. */
  float?: { icon: IconName; title: string; text: string }
}

const ok = (s: string, was?: string): Chip => ({ s, tone: 'ok', was })
const info = (s: string, was?: string): Chip => ({ s, tone: 'info', was })
const warn = (s: string, was?: string): Chip => ({ s, tone: 'warn', was })
const mute = (s: string): Chip => ({ s, tone: 'mute' })

const STAGES: Block = { k: 'stages', items: ['Enquiry', 'Quotation', 'Verified', 'Approved', 'Shipment', 'Job'] }
const JOB_TABS = ['Info', 'Party', 'Costing', 'Containers', 'Routing', 'Ledger']

export const SEA_CHARGES: [string, number, number][] = [
  ['Ocean freight, 40 ft high cube', 9800, 7900],
  ['Terminal handling, Jebel Ali', 1450, 1180],
  ['Delivery order fee', 650, 480],
  ['Customs clearance', 900, 520],
  ['Delivery to Al Quoz warehouse', 1350, 980],
]
const AIR_CHARGES: [string, number, number][] = [
  ['Air freight, 1410 kg', 9870, 7755],
  ['Airway bill fee', 150, 75],
  ['Security screening', 420, 310],
  ['Pickup, Al Quoz to airport', 650, 430],
]
const money = (n: number) => n.toLocaleString('en-US')

export const invoice = (charges: [string, number, number][], total: string): Block => ({
  k: 'table',
  cols: ['Description', 'Qty', 'Unit price', 'Total'],
  w: [5, 1, 2, 2],
  keep: [0, 3],
  rows: charges.map(([name, sale]) => [name, '1', money(sale), money(sale)]),
  foot: ['Total', total],
})

const costing = (charges: [string, number, number][]): Block => ({
  k: 'table',
  cols: ['Charge', 'Sale', 'Cost', 'Gross profit'],
  w: [5, 2, 2, 2.4],
  keep: [0, 1, 3],
  rows: charges.map(([name, sale, cost]) => [name, money(sale), money(cost), ok(`+${money(sale - cost)}`)]),
})

const warehouse = (code: string, statuses: Chip[]): Block => ({
  k: 'table',
  cols: ['Document', 'Status', 'Warehouse', 'Party', 'Job'],
  w: [2.8, 1.8, 1.6, 3.7, 3.1],
  keep: [0, 1, 3],
  rows: [
    [`${code}/2026/00064`, statuses[0], 'Al Quoz', 'Al Noor Trading LLC', 'JOB/LI/2026/00214'],
    [`${code}/2026/00063`, statuses[1], 'Jebel Ali', 'Palm Grove Foods', 'JOB/AE/2026/00221'],
    [`${code}/2026/00062`, statuses[2], 'Al Quoz', 'Harbour Lane Shipping', 'JOB/LI/2026/00211'],
    [`${code}/2026/00061`, statuses[3], 'Jebel Ali', 'Eastern Home Goods Co.', 'JOB/FI/2026/00198'],
  ],
})

export const SHOTS: Record<ScreenId, Shot> = {
  'film-quote': {
    place: 'Customer portal',
    title: 'Quotation QTN/2026/00118',
    chip: ok('Approved', 'Sent'),
    body: [
      invoice(SEA_CHARGES, 'AED 14,150'),
      { k: 'act', title: 'Your decision', text: 'Approve or reject this quotation.', button: 'Approve quote', done: 'Approved', other: 'Reject' },
    ],
  },
  'film-stages': {
    place: 'Job file',
    title: 'JOB/FI/2026/00223',
    chip: info('In progress'),
    body: [
      STAGES,
      {
        k: 'fields',
        items: [
          ['Quotation', 'QTN/2026/00118'],
          ['Shipment', 'SHP/2026/00224'],
          ['Client', 'Al Noor Trading LLC'],
          ['Vessel', 'MV Gulf Pioneer'],
          ['House bill', 'GSFSHA00223'],
          ['Container', 'KFSU4821903'],
        ],
        hot: [0, 1],
      },
      { k: 'tabs', items: ['Documents', 'Invoices', 'Milestones', 'Notes', 'Bills of lading'], on: 2 },
    ],
    float: { icon: 'file', title: 'Job opened', text: 'From QTN/2026/00118' },
  },
  'film-invoice': {
    place: 'Accounts',
    title: 'Sales invoice INV/2026/00341',
    chip: ok('Posted', 'Draft'),
    body: [invoice(SEA_CHARGES, 'AED 14,150')],
    float: { icon: 'invoice', title: 'Five charges from the job', text: 'JOB/FI/2026/00223' },
  },
  'film-air': {
    place: 'Job file',
    title: 'JOB/AE/2026/00221',
    chip: ok('Booking confirmed'),
    body: [
      {
        k: 'fields',
        items: [
          ['From', 'DXB Dubai'],
          ['To', 'NBO Nairobi'],
          ['Flight', 'BC 721'],
          ['House airway bill', 'GSFDXB00221'],
          ['Master airway bill', '999-41822360'],
          ['Chargeable weight', '1,410 kg'],
          ['Pieces', '96'],
          ['Departure', '23 Dec 2026'],
          ['Arrival', '24 Dec 2026'],
        ],
        hot: [3, 4],
      },
      STAGES,
    ],
    float: { icon: 'air', title: 'Dubai to Nairobi', text: 'Palm Grove Foods' },
  },
  'film-sea': {
    place: 'Job file',
    title: 'JOB/FI/2026/00223',
    chip: info('In progress'),
    body: [
      { k: 'tabs', items: JOB_TABS, on: 0 },
      {
        k: 'fields',
        items: [
          ['From', 'CNSHA Shanghai'],
          ['To', 'AEJEA Jebel Ali'],
          ['Vessel', 'MV Gulf Pioneer'],
          ['Voyage', 'GP412E'],
          ['House bill', 'GSFSHA00223'],
          ['Master bill', 'BCLSHA264418'],
          ['Container', 'KFSU4821903'],
          ['Departure', '09 Dec 2026'],
          ['Arrival', '03 Jan 2027'],
        ],
        hot: [2, 3, 6],
      },
    ],
    float: { icon: 'sea', title: 'Container loaded', text: 'KFSU4821903' },
  },
  'film-modes': {
    place: 'Operations',
    title: 'All jobs',
    body: [
      {
        k: 'table',
        cols: ['Job', 'Mode', 'Client', 'Route', 'ETA'],
        w: [3.4, 2.5, 3.5, 3.5, 1.2],
        keep: [0, 1, 3],
        rows: [
          ['JOB/FI/2026/00223', info('Sea FCL import'), 'Al Noor Trading LLC', 'Shanghai to Jebel Ali', '03 Jan'],
          ['JOB/AE/2026/00221', warn('Air export'), 'Palm Grove Foods', 'Dubai to Nairobi', '24 Dec'],
          ['JOB/AI/2026/00219', warn('Air import'), 'Al Noor Trading LLC', 'Frankfurt to Dubai', '24 Dec'],
          ['JOB/LI/2026/00214', info('Sea LCL import'), 'Al Noor Trading LLC', 'Mumbai to Jebel Ali', '29 Dec'],
          ['JOB/NV/2026/00211', ok('NVOCC export'), 'Harbour Lane Shipping', 'Jebel Ali to Mombasa', '06 Jan'],
          ['JOB/RF/2026/00208', mute('Road freight'), 'Al Noor Trading LLC', 'Dubai to Riyadh', '28 Dec'],
        ],
      },
    ],
    float: { icon: 'box', title: 'Every mode, one list', text: 'Sea, air, NVOCC and road' },
  },
  'film-shipment': {
    place: 'Customer portal',
    title: 'Shipment SHP/2026/00224',
    chip: info('In transit'),
    body: [
      {
        k: 'miles',
        items: [
          ['Booking confirmed', '28 Nov, Shanghai'],
          ['Cargo received', '04 Dec, Shanghai'],
          ['Vessel departed', '09 Dec, Shanghai'],
        ],
        next: 'In transit',
      },
      {
        k: 'docs',
        items: [
          ['Bill of lading', 'HBL', ok('Download')],
          ['Commercial invoice', 'From the shipper', ok('Download')],
          ['Packing list', 'From the shipper', ok('Download')],
        ],
      },
    ],
    float: { icon: 'sea', title: 'Vessel departed Shanghai', text: 'MV Gulf Pioneer' },
  },
  'film-pay': {
    place: 'Customer portal',
    title: 'Invoice INV/2026/00341',
    chip: info('Posted'),
    body: [
      { k: 'stats', items: [['Total', 'AED 14,150'], ['Due date', '11 Jan 2027'], ['Balance due', 'AED 14,150']] },
      {
        k: 'table',
        cols: ['Charge', 'Amount'],
        w: [6, 2],
        keep: [0, 1],
        rows: SEA_CHARGES.slice(0, 3).map(([name, sale]) => [name, money(sale)]),
      },
      { k: 'act', title: 'Ready to pay?', text: 'Payment opens with your provider.', button: 'Pay now', done: 'Opening payment', other: 'Download PDF' },
    ],
  },
  'film-track': {
    place: 'Public tracking',
    title: 'JOB/FI/2026/00223',
    chip: warn('In transit'),
    body: [{ k: 'map' }],
  },
  'film-vendor-jobs': {
    place: 'Vendor portal',
    title: 'Your jobs',
    body: [
      {
        k: 'list',
        items: [
          ['sea', 'JOB/FI/2026/00223', 'Jebel Ali to Al Quoz, offer AED 980', ok('Approved', 'Sent')],
          ['sea', 'JOB/LI/2026/00214', 'Jebel Ali to Ajman, offer AED 2,150', ok('Approved', 'Sent')],
          ['road', 'JOB/RF/2026/00208', 'Dubai to Riyadh, offer AED 1,640', info('Sent')],
          ['stamp', 'JOB/CC/2026/00205', 'Jebel Ali to Sharjah, offer AED 720', warn('Negotiating')],
          ['air', 'JOB/AI/2026/00219', 'Dubai Airport to Al Barsha, offer AED 460', info('Sent')],
        ],
      },
    ],
    float: { icon: 'check', title: 'Offer approved', text: 'AED 980, JOB/FI/2026/00223' },
  },
  'film-vendor-invoice': {
    place: 'Vendor portal',
    title: 'Post an invoice',
    body: [
      {
        k: 'form',
        items: [
          ['Total amount', '980.00'],
          ['Currency', 'AED'],
          ['Invoice date', '16 Dec 2026'],
          ['Due date', '30 Dec 2026'],
        ],
      },
      { k: 'docs', items: [['invoice.pdf', 'Attached file', ok('Added')]] },
      { k: 'act', title: 'Send for review', text: 'Your forwarder checks it before posting.', button: 'Post invoice', done: 'Sent' },
    ],
  },
  'film-vendor-due': {
    place: 'Vendor portal',
    title: 'Upcoming due',
    body: [
      { k: 'stats', items: [['Open invoices', '3'], ['Overdue', '0'], ['Next due', '30 Dec']] },
      {
        k: 'table',
        cols: ['Invoice', 'Due date', 'Amount'],
        w: [3, 3, 2.4],
        keep: [0, 1, 2],
        rows: [
          ['PI/2026/00187', '30 Dec 2026', 'AED 980'],
          ['PI/2026/00179', '05 Jan 2027', 'AED 2,150'],
          ['PI/2026/00171', '12 Jan 2027', 'AED 1,640'],
        ],
      },
    ],
    float: { icon: 'clock', title: 'Next payment', text: 'AED 980 on 30 Dec' },
  },
  'film-profit': {
    place: 'Job file',
    title: 'Profit and loss, JOB/FI/2026/00223',
    body: [
      { k: 'stats', items: [['Revenue', 'AED 14,150'], ['Cost', 'AED 11,060'], ['Gross profit', 'AED 3,090']] },
      { k: 'margin', items: SEA_CHARGES },
    ],
    float: { icon: 'chart', title: 'AED 3,090 gross profit', text: 'Before the job is closed' },
  },
  'film-costing': {
    place: 'Job file',
    title: 'Costing, JOB/FI/2026/00223',
    body: [
      costing(SEA_CHARGES),
      { k: 'act', title: 'Charges ready', text: 'Raise the invoice from these lines.', button: 'Generate sales invoice', done: 'Invoice created' },
    ],
  },
  'film-accounts': {
    place: 'Accounts',
    title: 'Accounts menu',
    body: [
      {
        k: 'tiles',
        on: 1,
        items: [
          ['clock', 'AP aging', 'Payables by age'],
          ['invoice', 'AR open items', 'Paid and balance due'],
          ['file', 'AP open items', 'Balance by vendor'],
          ['pay', 'Cheques and PDC', 'Post-dated cheques'],
          ['bank', 'Bank reconciliation', 'Match the statement'],
          ['chart', 'Financial reports', 'Trial balance to VAT'],
        ],
      },
    ],
  },
  'page-air-costing': {
    place: 'Job file',
    title: 'Costing, JOB/AE/2026/00221',
    body: [
      costing(AIR_CHARGES),
      { k: 'act', title: 'Charges ready', text: 'Raise the invoice from these lines.', button: 'Generate sales invoice', done: 'Invoice created' },
    ],
  },
  'page-air-documents': {
    place: 'Job file',
    title: 'Documents, JOB/AE/2026/00221',
    body: [
      {
        k: 'docs',
        items: [
          ['House airway bill', 'HAWB', ok('Customer download', 'Hidden')],
          ['Master airway bill', 'MAWB', mute('Staff only')],
          ['Commercial invoice', 'Uploaded', ok('Customer download', 'Hidden')],
          ['Packing list', 'Uploaded', ok('Customer download', 'Hidden')],
        ],
      },
    ],
    float: { icon: 'user', title: 'You choose who sees it', text: 'Set for each file' },
  },
  'page-air-invoice': {
    place: 'Accounts',
    title: 'Sales invoice, JOB/AE/2026/00221',
    chip: ok('Posted', 'Draft'),
    body: [invoice(AIR_CHARGES, 'AED 11,090')],
    float: { icon: 'invoice', title: 'Four charges from the job', text: 'Nothing typed again' },
  },
  'page-air-portal': {
    place: 'Customer portal',
    title: 'Shipment SHP/2026/00222',
    chip: ok('Booking confirmed'),
    body: [
      {
        k: 'miles',
        items: [
          ['Booking confirmed', '19 Dec, Dubai'],
          ['Accepted at airport', '21 Dec, Dubai'],
        ],
        next: 'Departure',
      },
      {
        k: 'docs',
        items: [
          ['House airway bill', 'HAWB', ok('Download')],
          ['Master airway bill', 'MAWB', mute('View only')],
          ['Commercial invoice', 'From the shipper', ok('Download')],
        ],
      },
    ],
    float: { icon: 'air', title: 'Accepted at the airport', text: '21 Dec, Dubai' },
  },
  'page-air-profit': {
    place: 'Job file',
    title: 'Profit and loss, JOB/AE/2026/00221',
    body: [
      { k: 'stats', items: [['Revenue', 'AED 11,090'], ['Cost', 'AED 8,570'], ['Gross profit', 'AED 2,520']] },
      { k: 'margin', items: AIR_CHARGES },
    ],
    float: { icon: 'chart', title: 'AED 2,520 gross profit', text: 'Before the invoice goes out' },
  },
  'page-asn': {
    place: 'Warehouse',
    title: 'Expected deliveries (ASN)',
    body: [warehouse('ASN', [ok('Confirmed'), warn('Unloading', 'Picked'), mute('Draft'), ok('Confirmed')])],
    float: { icon: 'in', title: 'Unloading started', text: 'ASN/2026/00063' },
  },
  'page-receipts': {
    place: 'Warehouse',
    title: 'Goods receipts (GRN)',
    body: [warehouse('GRN', [ok('Posted', 'Draft'), ok('Posted'), mute('Draft'), ok('Posted')])],
    float: { icon: 'box', title: 'Stock received', text: 'GRN/2026/00064' },
  },
  'page-dispatch': {
    place: 'Warehouse',
    title: 'Dispatch orders (GDO)',
    body: [warehouse('GDO', [ok('Confirmed', 'Draft'), warn('Unloading'), mute('Draft'), ok('Confirmed')])],
    float: { icon: 'out', title: 'Dispatch confirmed', text: 'GDO/2026/00064' },
  },
  'page-bookings': {
    place: 'NVOCC',
    title: 'Bookings for VY-2618',
    body: [
      {
        k: 'table',
        cols: ['Booking', 'Shipper', 'Consignee', 'Weight', 'Status'],
        w: [2.5, 3.7, 3.1, 1.6, 1.4],
        keep: [0, 1, 4],
        rows: [
          ['BKG/2026/00091', 'Palm Grove Foods', 'Highland Grocers Ltd', '8,200 kg', info('Booked')],
          ['BKG/2026/00092', 'Al Noor Trading LLC', 'Coastline Traders', '10,300 kg', info('Booked')],
          ['BKG/2026/00093', 'Harbour Lane Shipping', 'Coastline Traders', '12,400 kg', info('Booked')],
          ['BKG/2026/00094', 'Eastern Home Goods Co.', 'Lakeside Furniture', '14,500 kg', info('Booked')],
        ],
      },
    ],
    float: { icon: 'sea', title: 'Jebel Ali to Mombasa', text: 'Four bookings on one voyage' },
  },
  'page-containers': {
    place: 'Job file',
    title: 'Containers, JOB/FI/2026/00223',
    body: [
      { k: 'tabs', items: JOB_TABS, on: 3 },
      {
        k: 'list',
        items: [
          ['box', 'KFSU4821903', "40' HC, seal SL204518", ok('Loaded', 'Stuffed')],
          ['box', 'KFSU3307718', "40' HC, seal SL204519", ok('Loaded', 'Stuffed')],
          ['box', 'KFSU5512046', "20' DV, seal SL204520", ok('Loaded', 'Stuffed')],
        ],
      },
    ],
    float: { icon: 'check', title: 'All containers loaded', text: 'Seals recorded on the job' },
  },
  'page-customs-documents': {
    place: 'Customs clearance',
    title: 'Entry pack and documents',
    body: [
      { k: 'act', title: 'Customs entry pack', text: 'Made from the job and its documents.', button: 'Generate entry pack', done: 'Pack ready', other: 'Preview PDF' },
      {
        k: 'docs',
        items: [
          ['Commercial invoice', 'Uploaded', ok('Customer download')],
          ['Packing list', 'Uploaded', ok('Customer download')],
        ],
      },
    ],
    float: { icon: 'stamp', title: 'Entry pack ready', text: 'JOB/CC/2026/00205' },
  },
  'page-customs': {
    place: 'Job file',
    title: 'Customs clearance job',
    chip: info('In progress'),
    body: [
      STAGES,
      { k: 'tabs', items: ['CC details', 'Checklist', 'Declaration', 'Queries', 'CC finance'], on: 1 },
      {
        k: 'fields',
        items: [
          ['Bill of lading', 'GSFSHA00223'],
          ['Container', 'KFSU4821903'],
          ['HS code', '9403.60'],
          ['Pieces', '640'],
          ['Gross weight', '18,420 kg'],
          ['Client reference', 'PO-7781'],
        ],
        hot: [2],
      },
    ],
    float: { icon: 'stamp', title: 'Checklist and declaration', text: 'On the shipment itself' },
  },
  'page-documents': {
    place: 'Job file',
    title: 'Documents, JOB/FI/2026/00223',
    body: [
      {
        k: 'docs',
        items: [
          ['Bill of lading', 'GSFSHA00223', ok('Customer and vendor', 'Hidden')],
          ['Commercial invoice', 'Uploaded', ok('Customer download', 'Hidden')],
          ['Packing list', 'Uploaded', ok('Customer download', 'Hidden')],
          ['Certificate of origin', 'Uploaded', ok('Customer download', 'Hidden')],
        ],
      },
    ],
    float: { icon: 'file', title: 'Shared with the customer', text: 'Bill of lading' },
  },
  'page-land-costing': {
    place: 'Job file',
    title: 'Costing, JOB/RF/2026/00208',
    body: [
      {
        k: 'table',
        cols: ['Charge', 'Unit', 'Qty', 'Sale'],
        w: [5, 2, 1, 2],
        keep: [0, 3],
        rows: [
          ['Truck, Dubai to Riyadh', 'Shipment', '1', '4,800'],
          ['Border handling', 'Shipment', '1', '750'],
          ['Loading and unloading', 'Shipment', '1', '400'],
        ],
        foot: ['Total sale', 'AED 5,950'],
      },
      { k: 'act', title: 'Charges ready', text: 'Raise the invoice from these lines.', button: 'Generate sales invoice', done: 'Invoice created' },
    ],
  },
  'page-land-documents': {
    place: 'Job file',
    title: 'Trip papers, JOB/RF/2026/00208',
    body: [
      {
        k: 'docs',
        items: [
          ['Consignment note', 'CMR', ok('Customer and vendor')],
          ['Commercial invoice', 'Uploaded', ok('Customer and vendor')],
          ['Proof of delivery', 'POD', ok('Customer and vendor', 'Waiting')],
        ],
      },
    ],
    float: { icon: 'road', title: 'Proof of delivery added', text: 'Dubai to Riyadh' },
  },
  'page-land': {
    place: 'Job file',
    title: 'JOB/RF/2026/00208',
    chip: info('In progress'),
    body: [
      {
        k: 'fields',
        items: [
          ['From', 'Dubai'],
          ['To', 'Riyadh'],
          ['Client', 'Al Noor Trading LLC'],
          ['Departure', '26 Dec 2026'],
          ['Arrival', '28 Dec 2026'],
          ['Cargo', 'Household goods'],
          ['Pieces', '640'],
          ['Gross weight', '18,420 kg'],
          ['Client reference', 'PO-7781'],
        ],
        hot: [0, 1],
      },
      STAGES,
    ],
    float: { icon: 'road', title: 'Dubai to Riyadh', text: 'Arrives 28 Dec' },
  },
  'page-loadlist': {
    place: 'NVOCC',
    title: 'Vessel load list, VY-2618',
    body: [
      { k: 'tabs', items: ['NVOCC load list', 'Export load list', 'Import DSO'], on: 0 },
      {
        k: 'table',
        cols: ['Container', 'Booking', 'Seal', 'Weight', 'Status'],
        w: [2.5, 2.8, 2, 2, 2.4],
        keep: [0, 3, 4],
        rows: [
          ['KFSU4821910', 'BKG/2026/00091', 'SL204610', '8,200 kg', ok('Vessel loaded', 'Stuffed')],
          ['KFSU4821911', 'BKG/2026/00092', 'SL204611', '10,300 kg', info('Stuffed', 'Received')],
          ['KFSU4821912', 'BKG/2026/00093', 'SL204612', '12,400 kg', mute('Received')],
          ['KFSU4821913', 'BKG/2026/00094', 'SL204613', '14,500 kg', mute('Received')],
        ],
      },
    ],
    float: { icon: 'sea', title: 'Vessel loaded', text: 'KFSU4821910' },
  },
  'page-notifications': {
    place: 'Notifications',
    title: 'Two unread',
    body: [
      {
        k: 'list',
        items: [
          ['check', 'Quotation approved', 'Al Noor Trading LLC approved QTN/2026/00118', info('New')],
          ['sea', 'Vessel departed', 'MV Gulf Pioneer left Shanghai', info('New')],
          ['invoice', 'Purchase invoice received', 'Desert Line Transport LLC sent PI/2026/00187', mute('Read')],
          ['file', 'Document uploaded', 'Packing list added to JOB/AE/2026/00221', mute('Read')],
        ],
      },
    ],
    float: { icon: 'bell', title: 'Opens the record', text: 'One click from the alert' },
  },
  'page-reports': {
    place: 'Reports',
    title: 'Module reports',
    body: [
      {
        k: 'tiles',
        on: 1,
        items: [
          ['file', 'Quotation', 'Formats and conversion'],
          ['sales', 'Sales', 'Pipeline, win and loss'],
          ['user', 'Customer service', 'Enquiries and pricing'],
          ['box', 'Operations', 'Jobs and deliveries'],
          ['chart', 'MIS', 'Management figures'],
          ['sea', 'NVOCC', 'Voyages and lanes'],
        ],
      },
    ],
  },
  'page-stock': {
    place: 'Warehouse',
    title: 'Stock on hand',
    body: [
      { k: 'tabs', items: ['On hand', 'Movements', 'Low stock', 'Lot aging', 'Transfers'], on: 0 },
      {
        k: 'table',
        cols: ['Item', 'Goods', 'Warehouse', 'Qty'],
        w: [2.4, 3.4, 2.4, 1.2],
        keep: [0, 1, 3],
        rows: [
          ['CTN-HOME', 'Household goods, cartons', 'Al Quoz', '240'],
          ['PAL-DATE', 'Dates, pallets', 'Al Quoz', '36'],
          ['CTN-FURN', 'Furniture, flat packed', 'Jebel Ali', '120'],
          ['DRM-OIL', 'Cooking oil, drums', 'Jebel Ali', '58'],
        ],
      },
    ],
    float: { icon: 'store', title: 'Two warehouses', text: 'One stock list' },
  },
  'page-storage': {
    place: 'Warehouse',
    title: 'Calculate storage',
    body: [
      {
        k: 'form',
        items: [
          ['Warehouse', 'Al Quoz'],
          ['Party', 'Al Noor Trading LLC'],
          ['Free days', '7'],
          ['Rate per day', 'AED 85'],
          ['Overdue rate per day', 'AED 120'],
          ['Currency', 'AED'],
        ],
      },
    ],
    float: { icon: 'calc', title: 'Creates a draft invoice', text: 'From your own rates' },
  },
  'page-tariffs': {
    place: 'NVOCC',
    title: 'Tariffs',
    body: [
      {
        k: 'table',
        cols: ['Trade lane', 'Valid to', 'FCL rate', 'Status'],
        w: [4, 2.4, 2, 1.8],
        keep: [0, 2, 3],
        rows: [
          ['Jebel Ali to Mombasa', '31 Jan 2027', 'USD 1,450', ok('Active')],
          ['Jebel Ali to Karachi', '31 Dec 2026', 'USD 820', ok('Active')],
          ['Shanghai to Jebel Ali', '31 Jan 2027', 'USD 2,150', ok('Active')],
          ['Jebel Ali to Dar es Salaam', '31 Jan 2027', 'USD 1,580', ok('Active')],
          ['Mumbai to Jebel Ali', '31 Jan 2027', 'USD 760', ok('Active')],
        ],
      },
    ],
    float: { icon: 'sales', title: 'USD 1,450', text: 'Jebel Ali to Mombasa' },
  },
  'page-track': {
    place: 'Track and trace',
    title: 'JOB/FI/2026/00223',
    chip: warn('In transit'),
    body: [{ k: 'map' }],
  },
  'page-users': {
    place: 'Settings',
    title: 'Users',
    body: [
      {
        k: 'table',
        cols: ['Name', 'Role', 'Last sign-in', 'Status'],
        w: [3, 3, 2.6, 1.8],
        keep: [0, 1, 3],
        rows: [
          ['Sara Malik', 'Tenant admin', '20 Dec, 12:10', ok('Active')],
          ['Hassan Qureshi', 'Operations', '21 Dec, 12:11', ok('Active')],
          ['Maya Joseph', 'Sales', '20 Dec, 12:12', ok('Active')],
          ['Daniel Okoro', 'Finance', '21 Dec, 12:13', ok('Active')],
          ['Rania Aziz', 'Documentation', '20 Dec, 12:14', ok('Active')],
        ],
      },
    ],
    float: { icon: 'user', title: 'Access follows the role', text: 'Set once for each person' },
  },
  'page-voyage': {
    place: 'NVOCC',
    title: 'Voyage VY-2618',
    chip: ok('Open'),
    body: [
      {
        k: 'fields',
        items: [
          ['Documents cut-off', '05 Jan 2027'],
          ['VGM cut-off', '06 Jan 2027'],
          ['Container yard cut-off', '06 Jan 2027'],
          ['Cargo cut-off', '06 Jan 2027'],
          ['Slots', '40'],
          ['LCL capacity', '120 CBM'],
        ],
        hot: [0, 1],
      },
      { k: 'stats', items: [['Revenue', '86,400'], ['Cost', '67,100'], ['Gross profit', '19,300']] },
    ],
    float: { icon: 'clock', title: 'Documents due 5 Jan', text: 'Sails 8 Jan' },
  },
  'page-voyages': {
    place: 'NVOCC',
    title: 'Vessel voyages',
    body: [
      {
        k: 'table',
        cols: ['Voyage', 'Vessel', 'Route', 'ETD', 'ETA', 'Status'],
        w: [1.4, 2.8, 4.3, 1.2, 1.2, 1.5],
        keep: [0, 2, 5],
        rows: [
          ['VY-2618', 'MV Gulf Pioneer', 'Jebel Ali to Mombasa', '08 Jan', '19 Jan', ok('Open')],
          ['VY-2619', 'MV Coral Star', 'Jebel Ali to Karachi', '12 Jan', '16 Jan', ok('Open')],
          ['VY-2615', 'MV Blue Horizon', 'Shanghai to Jebel Ali', '20 Dec', '07 Jan', info('Sailed', 'Open')],
          ['VY-2611', 'MV Gulf Pioneer', 'Jebel Ali to Dar es Salaam', '10 Dec', '22 Dec', mute('Arrived')],
        ],
      },
    ],
    float: { icon: 'sea', title: 'VY-2615 has sailed', text: 'Shanghai to Jebel Ali' },
  },
  'page-warehouse': {
    place: 'Warehouse',
    title: 'Warehouse menu',
    body: [
      {
        k: 'tiles',
        on: 0,
        items: [
          ['in', 'Expected deliveries', 'Confirm and unload'],
          ['box', 'Goods receipts', 'Post stock to lots'],
          ['store', 'Stock', 'On hand and moves'],
          ['out', 'Dispatch orders', 'Release goods'],
          ['calc', 'Storage', 'Charges and drafts'],
          ['gear', 'Settings', 'Free days and rates'],
        ],
      },
    ],
  },
}
