# Navigation baseline (locked)

Captured 2026-12-29 at commit `8482604`, before the redesign. The live site (https://www.kingfishertec.com) showed the same navigation on that date.

**Rule:** labels, order, grouping and destinations below must not change. Only the visual design may change.
The exact captured data is in `navigation-baseline.json`; compare against it during final testing.

## 1. Desktop navbar (wider than 900px)

The logo links to `/`. Items, in order:

| Label | Destination |
|---|---|
| Platform | `dropdown` |
| Solutions | `dropdown` |
| Features | `dropdown` |
| Security | `/security` |
| Company | `dropdown` |
| Login | `https://freightnest.kingfishertec.com` |
| Book a Demo | `/contact` |

The theme switch (light/dark) sits just before Login. Dropdowns open on click, not hover.

## 2. Dropdowns

### Platform (12 links)

**Operations**

| Label | Destination | Description |
|---|---|---|
| Air Freight | `/platform/air-freight` | Import & export air shipments, booking, AWB, flight milestones, … |
| Sea Freight | `/platform/sea-freight` | Full-container and LCL ocean operations, vessels, containers, BL… |
| NVOCC | `/platform/nvocc` | Operate as the carrier, voyages, bookings, load lists, HBL, spac… |
| Land & Courier | `/platform/land-courier` | Road transport and courier movements, pickup, assignment, in-tra… |
| Customs Clearance | `/platform/customs` | Declarations, exams, holds, and release, clearance stages on the… |
| Documentation | `/platform/documentation` | Shipment paperwork, BL / AWB workflows, pre-alerts, EDI, and ope… |
| Warehouse | `/platform/warehouse` | Receiving, handling, inventory, and release, warehouse / CFS act… |
| General Trading | `/platform/general-trading` | Connect external trading quote requests to freight quotations an… |
| Shipment Tracking | `/platform/tracking` | One status story for ops, CS, and customers, milestones, movemen… |

**Business**

| Label | Destination | Description |
|---|---|---|
| Finance & Accounts | `/platform/finance-accounts` | Job costing through invoicing, receivables, payables, and the le… |
| Reports & Analytics | `/platform/reports` | Turn operational and financial data into management reports, wit… |
| All platform modules | `/platform` | Browse the full stack |

### Solutions (9 links)

| Label | Destination | Description |
|---|---|---|
| Freight Forwarders | `/solutions/freight-forwarders` | Multi-modal forwarding on one ERP, quotations to invoice without stitchi… |
| Logistics Companies | `/solutions/logistics-companies` | Multi-mode operations with warehouse adjacency, transport handoffs, and … |
| NVOCC Operators | `/solutions/nvocc-operators` | Voyage-centric control for consolidators, space, HBLs and voyage P&L tog… |
| Customs Brokers | `/solutions/customs-brokers` | Clearance status, document checklists and customer visibility without a … |
| CFS & Warehouse Operators | `/solutions/cfs-warehouse` | Receiving, handling and release tied to freight jobs, CFS floor and ops … |
| Importers & Exporters | `/solutions/importers-exporters` | Work with your forwarder on shared shipment truth, status, docs and comm… |
| Transporters | `/solutions/transporters` | Haulage jobs, vendor performance and costs connected to the forwarder’s … |
| Courier Companies | `/solutions/courier-companies` | Consignments, delivery milestones and commercial close inside the same E… |
| All solutions | `/solutions` | Find your operator profile |

### Features (12 links)

**Capabilities**

| Label | Destination | Description |
|---|---|---|
| Operations Management | `/features/operations` | Air, ocean FCL/LCL, land, courier, NVOCC, warehouse, and customs… |
| Shipment Management | `/features/shipments` | A booking layer between accepted quotations and executable opera… |
| Quotation Management | `/features/quotations` | Build, verify, send, and convert quotations, with portal accept,… |
| Customer Management | `/features/customers` | Party profiles, contacts, credit context, and portal users on on… |
| Vendor Management | `/features/vendors` | Cost visibility, offers, document exchange, and purchase invoice… |

**More**

| Label | Destination | Description |
|---|---|---|
| Document Management | `/features/documents` | Collect booking and compliance documents with controlled visibil… |
| Financial Management | `/features/finance` | Invoices, credit notes, ledger, receipts, payments, AR/AP, and j… |
| Business Intelligence | `/features/business-intelligence` | MIS dashboards, financial statements, CRM insights, and operatio… |
| Users & Permissions | `/features/users-permissions` | Role-based staff access so each team sees the modules and action… |
| Activity Monitoring | `/features/activity-monitoring` | Operational conversations, notifications, and accountable histor… |
| Customer & vendor portals | `/portals` | Controlled collaboration |
| All features | `/features` | Capability map |

### Company (7 links)

**Company**

| Label | Destination | Description |
|---|---|---|
| About Us | `/about` | Vision, mission, and values |
| Customers | `/customers` | Operator outcomes |
| Pricing | `/pricing` | Plans and packaging |
| Careers | `/careers` | Join the team |

**Resources**

| Label | Destination | Description |
|---|---|---|
| Resources hub | `/resources` | Guides, insights, updates |
| FAQ | `/resources/faq` | Straight product answers |
| Contact | `/contact` | Demo, sales, support |

Descriptions in Platform, Solutions and Features are cut from each page's tagline. If a tagline is rewritten, the menu text changes too, so give the menu its own copy of these descriptions first.

## 3. Mobile menu (900px and narrower)

A flat list of 12 items without dropdowns. It differs from desktop on purpose or by history; keep it as it is.

| Label | Destination |
|---|---|
| Platform | `/platform` |
| Solutions | `/solutions` |
| Features | `/features` |
| Portals | `/portals` |
| Security | `/security` |
| Customers | `/customers` |
| Pricing | `/pricing` |
| About | `/about` |
| Resources | `/resources` |
| Careers | `/careers` |
| Login | `https://freightnest.kingfishertec.com` |
| Book a Demo | `/contact` |

## 4. Footer

| Label | Destination |
|---|---|
| Kingfisher Wings Technologies home | `/` |
| inquiry@kingfishertec.com | `mailto:inquiry@kingfishertec.com` |
| LinkedIn | `/#` |
| X | `/#` |
| YouTube | `/#` |
| Instagram | `/#` |

**Platform**

| Label | Destination |
|---|---|
| Air Freight | `/platform/air-freight` |
| Sea FCL & LCL | `/platform/sea-freight` |
| NVOCC | `/platform/nvocc` |
| Land & Courier | `/platform/land-courier` |
| Customs Clearance | `/platform/customs` |
| Documentation | `/platform/documentation` |
| Warehouse | `/platform/warehouse` |
| Trading | `/platform/general-trading` |
| Shipment Tracking | `/platform/tracking` |
| Finance & Accounts | `/platform/finance-accounts` |
| Reports & Analytics | `/platform/reports` |

**Solutions**

| Label | Destination |
|---|---|
| Freight Forwarders | `/solutions/freight-forwarders` |
| Logistics Companies | `/solutions/logistics-companies` |
| NVOCC Operators | `/solutions/nvocc-operators` |
| Customs Brokers | `/solutions/customs-brokers` |
| CFS & Warehouse Operators | `/solutions/cfs-warehouse` |
| Importers & Exporters | `/solutions/importers-exporters` |
| Transporters | `/solutions/transporters` |
| Courier Companies | `/solutions/courier-companies` |

**Company**

| Label | Destination |
|---|---|
| About Us | `/about` |
| Customers | `/customers` |
| Pricing | `/pricing` |
| Careers | `/careers` |
| Contact | `/contact` |
| Security & Privacy | `/security` |

**Resources**

| Label | Destination |
|---|---|
| Resources hub | `/resources` |
| FAQ | `/resources/faq` |
| Guides | `/resources/guides` |
| Features | `/features` |
| Portals | `/portals` |
| Platform | `/platform` |
| Solutions | `/solutions` |
| Terms | `/legal/terms` |
| Privacy | `/legal/privacy-policy` |
| Cookies | `/legal/cookie-policy` |
| Data Protection | `/legal/data-protection` |

The last four links (Terms to Data Protection) form the legal row at the bottom. The first six are the logo, email and social icons.

## 5. Issues found (not changed)

- The four social links go to `/#`, so they lead nowhere. Real profile URLs are needed.
- The homepage hero buttons, Get Started (`/#get-started`) and Talk to Sales (`/#sales`), do nothing because those sections do not exist.
- Unknown URLs return status 200 with a blank page.
- Both `kingfishertec.com` and `www.kingfishertec.com` serve the site, with no redirect between them.
