# Step 8: SEO, speed and quality report

Checked on 30 December 2026 on the local build (`redesign` branch). Nothing is committed or live.

## What changed

- All 51 pages are now finished HTML files. Before, only the homepage was; the rest needed JavaScript to show any text.
- Each page has its own title, description, canonical address and social preview in that file. The build stops if one is missing or repeated, or if a page does not have exactly one H1.
- Structured data: Organization and WebSite on the homepage, BreadcrumbList on the other 50 pages. No ratings or reviews are marked up.
- Wrong addresses now return a real 404 page with `noindex`. Before, they returned 200. Unknown modules, features, solutions and legal pages show this page too, instead of jumping to the parent page.
- Addresses with a trailing slash, `.html` or capital letters redirect (301) to the one correct address.
- Pages and scripts are compressed. Built files and fonts are cached for a year, pictures for 30 days, pages are always rechecked.
- Basic security headers added. Visitors no longer see technical mail errors when an email cannot be sent.
- Logo files are about half the size.

## Lighthouse

Scores are Performance / Accessibility / Best Practices / SEO. Measured on this computer with Lighthouse's standard phone and desktop settings. Real visitors' results depend on the hosting.

| Page | Device | Scores | Main content shown | Blocking time | Layout shift | Size |
|---|---|---|---|---|---|---|
| `/` | mobile | 100 / 100 / 100 / 100 | 1.4 s | 30 ms | 0 | 374 kB |
| `/contact` | mobile | 100 / 100 / 100 / 100 | 1.0 s | 0 ms | 0 | 206 kB |
| `/customers` | mobile | 100 / 100 / 100 / 100 | 0.9 s | 0 ms | 0 | 368 kB |
| `/features/quotations` | mobile | 100 / 100 / 100 / 100 | 1.4 s | 0 ms | 0 | 278 kB |
| `/legal/terms` | mobile | 100 / 100 / 100 / 100 | 0.9 s | 0 ms | 0 | 207 kB |
| `/platform` | mobile | 100 / 100 / 100 / 100 | 1.4 s | 0 ms | 0 | 401 kB |
| `/platform/air-freight` | mobile | 100 / 100 / 100 / 100 | 1.7 s | 0 ms | 0 | 317 kB |
| `/platform/sea-freight` | mobile | 99 / 100 / 100 / 100 | 2.0 s | 0 ms | 0 | 300 kB |
| `/portals/customer` | mobile | 99 / 100 / 100 / 100 | 2.0 s | 0 ms | 0 | 335 kB |
| `/pricing` | mobile | 100 / 100 / 100 / 100 | 0.9 s | 0 ms | 0 | 206 kB |
| `/resources/faq` | mobile | 100 / 100 / 100 / 100 | 0.9 s | 0 ms | 0 | 209 kB |
| `/solutions/freight-forwarders` | mobile | 100 / 100 / 100 / 100 | 1.4 s | 0 ms | 0 | 372 kB |
| `/` | desktop | 100 / 100 / 100 / 100 | 0.4 s | 0 ms | 0 | 382 kB |
| `/platform/sea-freight` | desktop | 100 / 100 / 100 / 100 | 0.5 s | 0 ms | 0 | 354 kB |
| `/portals/customer` | desktop | 100 / 100 / 100 / 100 | 0.4 s | 0 ms | 0 | 296 kB |
| `/solutions` | desktop | 100 / 100 / 100 / 100 | 0.2 s | 0 ms | 0 | 351 kB |

## Checks

| Check | Result |
|---|---|
| 51 pages: status, title, description, canonical, one H1, structured data | Pass |
| 336 linked pages, pictures, scripts and styles | All load |
| Sitemap | 51 addresses, identical to the page list |
| Widths 1440, 1280, 1024, 768, 390, 375 and 320 | No sideways scrolling |
| Pictures without alt text, repeated ids, skipped heading levels | None |
| Browser console on all pages | No errors |
| Contact and demo forms | Validation and sending work. Sending was simulated, so no email was sent |
| Menus, phone menu, theme, back button, section links | Pass |
| Build and type check | Pass |
| Lint | Warnings only, no errors |
| Navigation labels, order and links | Same as the original |

## Every page

Every page is indexable, listed in the sitemap, and its canonical address is `https://www.kingfishertec.com` plus the path shown. "Links in" counts pages that link to it from their main content, besides the menu and footer.

Main phrases were chosen from the page subject. **Their search volume has not been measured.**

| Page | Main phrase | Title (before " \| KingFisher Technologies") | H1 | Description | Structured data | Links in | Pictures | Words |
|---|---|---|---|---|---|---|---|---|
| `/` | freight forwarding software | Freight Forwarding Software | Run every shipment from one job file. | Freight forwarding software that connects quotations, air, sea and land jobs, documents, customer portals and accounts in one job file. Book a demo. | Organization, WebSite | 0 | 24 | 890 |
| `/platform` | freight management system | Freight Management System | A freight management system for the whole company | One freight management system for quotations, air, sea and road jobs, customs, warehouse, documents, tracking and accounts. Choose the modules you need. | BreadcrumbList | 23 | 6 | 460 |
| `/platform/air-freight` | air freight software | Air Freight Software for Import and Export | Air freight software for import and export | Run air import and export jobs with house and master airway bills, flight milestones, costing and invoicing in one file. See KingFisher air freight software. | BreadcrumbList | 12 | 5 | 755 |
| `/platform/sea-freight` | sea freight software | Sea Freight Software for FCL and LCL | Sea freight software for FCL and LCL | Manage FCL and LCL import and export with containers, bills of lading, cut-off dates, arrival notices and costing on one job. See KingFisher in a demo. | BreadcrumbList | 16 | 7 | 760 |
| `/platform/nvocc` | NVOCC software | NVOCC Software for Voyages and Bookings | NVOCC software built around the voyage | NVOCC software for voyages, bookings, load lists, house bills of lading and voyage profit. See cut-offs and capacity for each sailing in one place. | BreadcrumbList | 8 | 7 | 658 |
| `/platform/land-courier` | road freight software | Road Freight and Courier Job Software | Road and courier jobs, from pickup to proof of delivery | Manage road freight and courier jobs from pickup to proof of delivery, with transporters, border steps and costs on the same file. Book a KingFisher demo. | BreadcrumbList | 10 | 5 | 632 |
| `/platform/customs` | customs clearance software | Customs Clearance Software | Customs clearance your whole team can follow | Manage customs clearance jobs with document checklists, HS codes, declarations, duties, holds and release status that your whole team can see. | BreadcrumbList | 10 | 5 | 665 |
| `/platform/documentation` | freight documentation software | Freight Documentation Software | Freight documents created from the job | Create bills of lading, airway bills, arrival notices and delivery orders from the job, store shipment papers and control who can open them. | BreadcrumbList | 21 | 7 | 639 |
| `/platform/warehouse` | freight warehouse software | Freight Warehouse Software | Warehouse work linked to the freight job | Receive cargo, track stock and storage, dispatch goods and bill storage charges, all linked to the freight job. Warehouse software for forwarders and CFS. | BreadcrumbList | 9 | 7 | 655 |
| `/platform/general-trading` | trading quote requests | Trading Quote Request Integration | Turn trading requests into freight jobs | Bring quote requests from your trading website into KingFisher, turn them into freight quotations, and convert approved quotations into jobs. | BreadcrumbList | 1 | 5 | 606 |
| `/platform/tracking` | shipment tracking software | Shipment Tracking Software | One shipment status for everyone | Update a milestone once and share it with your team, the customer portal and a public tracking page. Shipment tracking for air, sea, road and courier. | BreadcrumbList | 20 | 7 | 607 |
| `/platform/finance-accounts` | freight accounting software | Freight Accounting Software | Freight accounting that starts with the job | Freight accounting software with job costing, sales and purchase invoices, receivables, payables, general ledger and financial statements in one system. | BreadcrumbList | 24 | 5 | 682 |
| `/platform/reports` | freight reporting software | Freight Reporting and Analytics Software | Freight reports from the work already recorded | Freight reports on jobs, sales, voyages, receivables and profit, produced from the records your teams already keep. See KingFisher reporting in a demo. | BreadcrumbList | 13 | 5 | 596 |
| `/features` | freight software features | Freight Software Features | Features for the work freight teams do every day | Explore KingFisher features for quotations, shipments, operations, documents, customers, vendors, finance, reports, permissions and activity history. | BreadcrumbList | 10 | 3 | 278 |
| `/features/operations` | freight operations management | Freight Operations Management | See every job, whatever the freight mode | See air, sea, road, courier, NVOCC, customs and warehouse jobs in one list, with milestones, costs and clear handovers between departments. | BreadcrumbList | 6 | 2 | 304 |
| `/features/shipments` | shipment booking software | Shipment Booking and Management | Turn an accepted quotation into a booked shipment | Turn accepted quotations into shipment bookings and jobs, with cargo, container and party details carried forward. See KingFisher in a demo. | BreadcrumbList | 1 | 2 | 286 |
| `/features/quotations` | freight quotation software | Freight Quotation Software | Freight quotations that customers can answer online | Prepare freight quotations, check them, send them, and let customers accept, reject or negotiate online. Accepted quotations become shipments and jobs. | BreadcrumbList | 3 | 2 | 263 |
| `/features/customers` | freight customer management | Freight Customer Management | One customer record for the whole company | Keep customer contacts, credit limits, quotations, shipments, invoices and portal users on one record that sales, operations and accounts share. | BreadcrumbList | 1 | 2 | 247 |
| `/features/vendors` | freight vendor management | Freight Vendor Management | Work with carriers and transporters in one place | Assign work to carriers, agents and transporters, exchange documents and receive purchase invoices for review through a separate vendor portal. | BreadcrumbList | 2 | 2 | 270 |
| `/features/documents` | shipment document management | Shipment Document Management | Keep every shipment document in the right place | Store shipment documents on the job and choose which files customers and vendors can view or download. Document management for freight companies. | BreadcrumbList | 2 | 2 | 254 |
| `/features/finance` | freight invoicing software | Freight Invoicing and Financial Management | Invoice from the job and follow the money | Create invoices from job charges, record payments, follow receivables and payables, and see the profit on each shipment. Book a KingFisher demo. | BreadcrumbList | 4 | 2 | 249 |
| `/features/business-intelligence` | freight business intelligence | Freight Business Intelligence | Understand how the freight business is doing | Follow profit, sales activity and operational performance with management reports built from your own jobs, invoices and customer records. | BreadcrumbList | 1 | 2 | 255 |
| `/features/users-permissions` | user roles and permissions | User Roles and Permissions | Give each person the access their job needs | Give each member of staff access to the modules, job types and actions their role needs, with separate sign-in for customers and vendors. | BreadcrumbList | 1 | 1 | 222 |
| `/features/activity-monitoring` | activity history | Activity History and Notifications | Know what changed, and who changed it | Keep comments, follow-ups and alerts on the job, with a history of important changes and sign-ins. Activity monitoring for freight teams. | BreadcrumbList | 1 | 1 | 214 |
| `/solutions` | logistics software solutions | Freight and Logistics Software Solutions | Find the setup that fits your operation | Freight software for forwarders, NVOCCs, customs brokers, warehouses, transporters, couriers and logistics companies. Find the setup for your operation. | BreadcrumbList | 10 | 4 | 316 |
| `/solutions/freight-forwarders` | freight forwarder software | Freight Forwarder Software | Software for freight forwarders who run every mode | Software for freight forwarders that connects quotations, air, sea and road jobs, documents, customer updates and accounting in one system. | BreadcrumbList | 2 | 5 | 473 |
| `/solutions/logistics-companies` | logistics management software | Logistics Management Software | Logistics software for freight, transport and storage | Logistics software that connects freight jobs, road transport, warehouse stock, vendors and invoicing, so every movement is billed correctly. | BreadcrumbList | 2 | 5 | 435 |
| `/solutions/nvocc-operators` | software for NVOCC operators | Software for NVOCC Operators | Run every sailing with the full picture | Software for NVOCC operators to plan voyages, fill capacity, build load lists, issue house bills and see the profit on every sailing. | BreadcrumbList | 2 | 3 | 387 |
| `/solutions/customs-brokers` | customs broker software | Customs Broker Software | Customs broker software that keeps clients informed | Customs broker software for clearance files, document checklists, HS codes, holds, duties and agency invoices, with status your clients can see. | BreadcrumbList | 2 | 3 | 393 |
| `/solutions/cfs-warehouse` | CFS warehouse software | CFS and Freight Warehouse Software | Software for container freight stations and warehouses | Software for container freight stations and freight warehouses. Record receiving, stock, storage charges and release against the freight job. | BreadcrumbList | 2 | 3 | 383 |
| `/solutions/importers-exporters` | importer shipment portal | Importer and Exporter Shipment Portal | See your shipments without chasing your forwarder | When your forwarder uses KingFisher, you can answer quotations, follow shipments, download documents and check invoices in one customer portal. | BreadcrumbList | 2 | 5 | 425 |
| `/solutions/transporters` | transport job software | Transport Job Software for Hauliers | Every transport job with the instructions attached | Manage transport jobs with clear instructions, delivery milestones, proof of delivery and invoices, as an operator or through a forwarder’s portal. | BreadcrumbList | 2 | 5 | 397 |
| `/solutions/courier-companies` | courier management software | Courier Management Software | Courier software that connects delivery and billing | Courier management software for consignments, delivery status, proof of delivery, costs and customer invoices, with online tracking by reference. | BreadcrumbList | 2 | 5 | 385 |
| `/portals` | freight portals | Freight Customer and Vendor Portals | Portals for your customers and your vendors | Give customers and vendors their own sign-in. Customers follow shipments and invoices, vendors handle assigned jobs, and your costs stay private. | BreadcrumbList | 3 | 2 | 278 |
| `/portals/customer` | freight customer portal | Freight Customer Portal | A freight portal your customers can use without calling you | A freight customer portal where clients answer quotations, follow shipments, download documents, view invoices and pay online when you allow it. | BreadcrumbList | 8 | 5 | 338 |
| `/portals/vendor` | freight vendor portal | Freight Vendor Portal | Give vendors their jobs, not your books | A portal for carriers, agents and transporters to see assigned jobs, share documents, send purchase invoices and check due dates. | BreadcrumbList | 7 | 2 | 352 |
| `/security` | freight software security | Security and Privacy | Your freight data, seen by the right people | How KingFisher keeps company data separate, controls access by role, protects documents, limits public tracking and handles online payments. | BreadcrumbList | 4 | 0 | 417 |
| `/customers` | freight software customers | Customers and Freight Operators | Made for companies that move freight | See how freight forwarders, NVOCCs, brokers, warehouses and transport companies use KingFisher, and read what freight teams say about it. | BreadcrumbList | 1 | 10 | 495 |
| `/pricing` | freight software pricing | Pricing and Plans | Pay for the modules your company needs | KingFisher pricing depends on your modules, freight modes and monthly jobs. Compare Starter, Growth and Enterprise, then ask for a quotation. | BreadcrumbList | 1 | 0 | 362 |
| `/about` | company or legal page | About Us | We make software for the people who run freight | KingFisher Technologies makes freight management software that connects sales, operations, documentation, customers, vendors and accounts. | BreadcrumbList | 0 | 2 | 336 |
| `/careers` | company or legal page | Careers | Work on software that freight teams use all day | Interested in freight and software? Learn about the work at KingFisher Technologies and how to introduce yourself to the team. | BreadcrumbList | 1 | 0 | 111 |
| `/contact` | company or legal page | Book a Demo or Contact Us | Book a demo or ask us a question | Book a KingFisher demo, ask about pricing or get help with your account. Send a message or email inquiry@kingfishertec.com. | BreadcrumbList | 3 | 0 | 167 |
| `/resources` | freight software resources | Freight Software Resources | Resources for freight teams | Guides, articles and answers about freight software, customer portals, security and moving work between departments. | BreadcrumbList | 4 | 2 | 254 |
| `/resources/faq` | freight software questions | Freight Software Questions and Answers | Frequently asked questions | Answers about KingFisher freight software: freight modes, portals, tracking, accounting, online payments, user access and getting started. | BreadcrumbList | 38 | 0 | 382 |
| `/resources/guides` | freight software guides | Freight Software Guides | Guides | Read how a shipment moves from quotation to invoice, what portal users can see, and which security questions to ask a software company. | BreadcrumbList | 1 | 0 | 480 |
| `/resources/insights` | freight operations insights | Freight Operations Insights | Insights for freight managers | Short articles on choosing freight software, passing work between departments and judging what a supplier says about security. | BreadcrumbList | 1 | 0 | 461 |
| `/resources/product-updates` | company or legal page | Product Updates | What KingFisher includes today | See what KingFisher includes today: freight jobs, customer and vendor portals, accounts, warehouse and reports. | BreadcrumbList | 1 | 0 | 167 |
| `/legal/terms` | company or legal page | Terms of Use | Terms of Use | Terms for using the KingFisher Technologies website, with a note on how access to the platform is agreed. | BreadcrumbList | 4 | 0 | 118 |
| `/legal/privacy-policy` | company or legal page | Privacy Policy | Privacy Policy | How KingFisher Technologies uses contact details sent through this website, and how data in the platform is processed. | BreadcrumbList | 50 | 0 | 198 |
| `/legal/cookie-policy` | company or legal page | Cookie Policy | Cookie Policy | How the KingFisher Technologies website uses cookies and browser storage for preferences and forms. | BreadcrumbList | 4 | 0 | 96 |
| `/legal/data-protection` | company or legal page | Data Protection | Data Protection | How KingFisher handles company separation, documents, access and activity records in the platform. | BreadcrumbList | 5 | 0 | 127 |

## Still open

- **Terms of Use** still says it is a draft placeholder. It needs legal text before launch.
- **Written approval** from the three companies in Customer voices, and confirmation of the plan details on Pricing.
- `kingfishertec.com` and `www.kingfishertec.com` both open today. The redirect to `www` is written but off, because it could loop if the hosting hides the original address. After launch, test it by setting `REDIRECT_TO_WWW=true`. Canonical tags already point to `www`.
- The `zod` package (checks form data) has a known memory weakness. The fix is a major version. The risk here is low because requests are limited to 32 kB, but it should be updated and retested.
- After launch: add the site to Google Search Console and submit `https://www.kingfishertec.com/sitemap.xml`.
- Planned photographs have not been supplied, and social links and office address are still missing.
