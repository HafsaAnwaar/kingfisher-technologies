/**
 * Locked navigation content. Labels, notes, order and destinations match
 * docs/redesign/navigation-baseline.json. Page copy can change without
 * changing the menus. Do not edit without approval.
 */
export type NavItem = { slug: string; to: string; label: string; note: string }

export const PLATFORM_OPERATIONS: NavItem[] = [
  { slug: 'air-freight', to: '/platform/air-freight', label: 'Air Freight', note: 'Import & export air shipments, booking, AWB, flight milestones, …' },
  { slug: 'sea-freight', to: '/platform/sea-freight', label: 'Sea Freight', note: 'Full-container and LCL ocean operations, vessels, containers, BL…' },
  { slug: 'nvocc', to: '/platform/nvocc', label: 'NVOCC', note: 'Operate as the carrier, voyages, bookings, load lists, HBL, spac…' },
  { slug: 'land-courier', to: '/platform/land-courier', label: 'Land & Courier', note: 'Road transport and courier movements, pickup, assignment, in-tra…' },
  { slug: 'customs', to: '/platform/customs', label: 'Customs Clearance', note: 'Declarations, exams, holds, and release, clearance stages on the…' },
  { slug: 'documentation', to: '/platform/documentation', label: 'Documentation', note: 'Shipment paperwork, BL / AWB workflows, pre-alerts, EDI, and ope…' },
  { slug: 'warehouse', to: '/platform/warehouse', label: 'Warehouse', note: 'Receiving, handling, inventory, and release, warehouse / CFS act…' },
  { slug: 'general-trading', to: '/platform/general-trading', label: 'General Trading', note: 'Connect external trading quote requests to freight quotations an…' },
  { slug: 'tracking', to: '/platform/tracking', label: 'Shipment Tracking', note: 'One status story for ops, CS, and customers, milestones, movemen…' },
]

export const PLATFORM_BUSINESS: NavItem[] = [
  { slug: 'finance-accounts', to: '/platform/finance-accounts', label: 'Finance & Accounts', note: 'Job costing through invoicing, receivables, payables, and the le…' },
  { slug: 'reports', to: '/platform/reports', label: 'Reports & Analytics', note: 'Turn operational and financial data into management reports, wit…' },
]

/** Footer order differs from the menu grouping. */
export const PLATFORM_FOOTER: { to: string; label: string }[] = [
  { to: '/platform/air-freight', label: 'Air Freight' },
  { to: '/platform/sea-freight', label: 'Sea FCL & LCL' },
  { to: '/platform/nvocc', label: 'NVOCC' },
  { to: '/platform/land-courier', label: 'Land & Courier' },
  { to: '/platform/customs', label: 'Customs Clearance' },
  { to: '/platform/documentation', label: 'Documentation' },
  { to: '/platform/warehouse', label: 'Warehouse' },
  { to: '/platform/general-trading', label: 'Trading' },
  { to: '/platform/tracking', label: 'Shipment Tracking' },
  { to: '/platform/finance-accounts', label: 'Finance & Accounts' },
  { to: '/platform/reports', label: 'Reports & Analytics' },
]

export const SOLUTION_NAV: NavItem[] = [
  { slug: 'freight-forwarders', to: '/solutions/freight-forwarders', label: 'Freight Forwarders', note: 'Multi-modal forwarding on one ERP, quotations to invoice without stitchi…' },
  { slug: 'logistics-companies', to: '/solutions/logistics-companies', label: 'Logistics Companies', note: 'Multi-mode operations with warehouse adjacency, transport handoffs, and …' },
  { slug: 'nvocc-operators', to: '/solutions/nvocc-operators', label: 'NVOCC Operators', note: 'Voyage-centric control for consolidators, space, HBLs and voyage P&L tog…' },
  { slug: 'customs-brokers', to: '/solutions/customs-brokers', label: 'Customs Brokers', note: 'Clearance status, document checklists and customer visibility without a …' },
  { slug: 'cfs-warehouse', to: '/solutions/cfs-warehouse', label: 'CFS & Warehouse Operators', note: 'Receiving, handling and release tied to freight jobs, CFS floor and ops …' },
  { slug: 'importers-exporters', to: '/solutions/importers-exporters', label: 'Importers & Exporters', note: 'Work with your forwarder on shared shipment truth, status, docs and comm…' },
  { slug: 'transporters', to: '/solutions/transporters', label: 'Transporters', note: 'Haulage jobs, vendor performance and costs connected to the forwarder’s …' },
  { slug: 'courier-companies', to: '/solutions/courier-companies', label: 'Courier Companies', note: 'Consignments, delivery milestones and commercial close inside the same E…' },
]

export const FEATURE_NAV: NavItem[] = [
  { slug: 'operations', to: '/features/operations', label: 'Operations Management', note: 'Air, ocean FCL/LCL, land, courier, NVOCC, warehouse, and customs…' },
  { slug: 'shipments', to: '/features/shipments', label: 'Shipment Management', note: 'A booking layer between accepted quotations and executable opera…' },
  { slug: 'quotations', to: '/features/quotations', label: 'Quotation Management', note: 'Build, verify, send, and convert quotations, with portal accept,…' },
  { slug: 'customers', to: '/features/customers', label: 'Customer Management', note: 'Party profiles, contacts, credit context, and portal users on on…' },
  { slug: 'vendors', to: '/features/vendors', label: 'Vendor Management', note: 'Cost visibility, offers, document exchange, and purchase invoice…' },
  { slug: 'documents', to: '/features/documents', label: 'Document Management', note: 'Collect booking and compliance documents with controlled visibil…' },
  { slug: 'finance', to: '/features/finance', label: 'Financial Management', note: 'Invoices, credit notes, ledger, receipts, payments, AR/AP, and j…' },
  { slug: 'business-intelligence', to: '/features/business-intelligence', label: 'Business Intelligence', note: 'MIS dashboards, financial statements, CRM insights, and operatio…' },
  { slug: 'users-permissions', to: '/features/users-permissions', label: 'Users & Permissions', note: 'Role-based staff access so each team sees the modules and action…' },
  { slug: 'activity-monitoring', to: '/features/activity-monitoring', label: 'Activity Monitoring', note: 'Operational conversations, notifications, and accountable histor…' },
]
