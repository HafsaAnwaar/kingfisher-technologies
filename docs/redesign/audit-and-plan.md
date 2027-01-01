# KingFisher website: audit and redesign plan

Prepared 2026-12-29. Status: **waiting for approval**. No site code has changed.

Sources: the live site, a local copy of the same build (its file fingerprints match the live site), gofreight.com, and the research in `product-intelligence/`.

---

## 1. Decisions needed

| # | Question | What I will do if there is no answer |
|---|---|---|
| 1 | Are the homepage statistics real? (₹250M+ freight per month, 480K+ shipments, 98.6% on time, 180+ carriers, 18 regions, 12,480 active shipments) | Remove them |
| 2 | Did Cargo Connect, Redwood Logistics and Kingfisher Wings Logistics approve their quotes and logos in writing? | Remove quotes and logos |
| 3 | Does the product have "AI monitoring"? The research lists no AI feature. | Remove all AI claims |
| 4 | Are "Live in weeks", the Starter/Growth/Enterprise plans and the 15% annual discount correct? | Remove "Live in weeks"; keep plan names, remove the discount |
| 5 | Should light be the default theme? The dark theme and switch stay. | Light by default |
| 6 | Which social profiles exist, and what are their addresses? | Hide the icons until there are real links |
| 7 | Is `www.kingfishertec.com` the main address? | Treat `www` as main in SEO tags; ask before any hosting change |

Items 1 to 3 are **live now**. If they are not true, they are worth correcting before the redesign is finished.

---

## 2. Audit of the current site

### What works and should stay
- Navy and orange are distinctive. None of the 18 comparison homepages reviewed earlier appeared to use this pair as its main identity.
- The navigation covers the product well, and every link opens a page.
- Every page has one H1. There are 22 route patterns built on shared templates.
- Real product screenshots exist: job detail, customer portal, vendor portal, plus a video on YouTube.
- Lighthouse mobile scores are good for accessibility (97) and best practices (100).

### Trust and content
| Problem | Evidence |
|---|---|
| Statistics with no source | Metrics strip and hero cards. `09-trust-and-credibility.md` lists such figures as not allowed until real |
| Testimonials that look unverified | Three quotes, all credited to an unnamed "Operations Team", with similar wording |
| AI claims with no matching feature | "24/7 AI Monitoring"; the hero is labelled "AI-powered logistics platform" |
| Internal notes published as copy | Customers: "not invented logo walls". FAQ: WhatsApp "should not be marketed as a core completed channel". Terms: "draft placeholder" |
| Vague main message | "Move Freight. Move Business." does not say this is freight forwarding software |
| Several names in use | KINGFISHER, Kingfisher Technologies, Kingfisher Wings Technologies, FreightNest |

### Design and usability
| Problem | Evidence |
|---|---|
| The homepage is too long | 10 sections, 10,839px on desktop and 15,637px on mobile. GoFreight's homepage is 6,343px on desktop |
| The real product is hard to find | The hero shows invented dashboard cards. Real screens appear only in the video and on inner pages |
| The same style everywhere | Dark panels, glowing borders and an orange gradient italic word in most headings |
| Too many equal choices | A grid of 20 modules, each in its own colour, with internal paths such as `/jobs/air-export` shown to visitors |
| Small text | 121 text elements under 11px on the mobile homepage |
| No consistent system | 40 different font sizes and 255 different colour values in the code |
| Main buttons do nothing | "Get Started" and "Talk to Sales" point to sections that do not exist |
| Contact form feels long | The homepage demo request is split into 4 steps |

### Speed and SEO
| Check | Result |
|---|---|
| Main content visible (LCP), slow 4G and slowed processor | **11.8 s**; Google's "good" limit is 2.5 s |
| Layout shift (CLS) | 0.00, good |
| JavaScript | One 636 KB file (183 KB compressed) for all pages |
| Titles and descriptions | The same on every page |
| `robots.txt` and `sitemap.xml` | Missing; both addresses return the homepage |
| Unknown addresses | Blank page with status 200 instead of 404 |
| Canonical, social preview and structured data | None |
| Lighthouse SEO, mobile | 92, failing on `robots.txt` |

The LCP test ran on a local copy that does not compress files, so the live figure is probably lower. Compare it only with later runs of the same test.

---

## 3. What to learn from GoFreight

| Area | What GoFreight does | What it means for KingFisher |
|---|---|---|
| Message | One outcome headline, one line of explanation, one button | Say what the product is and what it changes |
| Product | Product screens directly under the hero, tied to workflow steps | Lead with real KingFisher screens |
| Structure | About 6 main sections: hero, customers, product, beliefs, FAQ, demo | Fewer sections with one job each |
| Type | One family (Inter), 48px main heading, 40px section headings, medium weight | One calm type family with a fixed scale |
| Colour | Dark hero, then mostly white; one green for actions | Navy to open and close, light between, orange for actions only |
| Features | Text beside a screen, with three short points each | Replace card grids with this kind of depth |
| Trust | Named people with photos and full stories | Use only when we have approved customers |
| Calls to action | "Get Demo" at the top and again at the end | One main action throughout: Book a Demo |

**Not copied:** its green palette, wording, illustrations, layouts, hero grid or section order.

---

## 4. Design direction

**Idea: follow one job.** The product's real strength is that one job file carries a shipment from enquiry to invoice. The site will show one example job moving through those stages, using the stage order from the actual product: Enquiry, Quotation, Shipment, Job, Documents, Invoice.

| Element | Direction |
|---|---|
| Colour | Navy `#0A2942` (already the product's colour), white and a cool light grey. Orange `#FF751F` for actions and the current stage only, with dark button text for contrast |
| Type | Geist, already in use, hosted on our own server. Geist Mono only for real references such as job and container numbers. Retire the serif italic and gradient headings |
| Scale | 8 font sizes instead of 40; nothing under 12px |
| Layout | Left-aligned, wide product screens, clear dividers. Cards only for real choices |
| Images | Original freight photography style for context; real screenshots for the product. Never mixed into fake dashboards |
| Motion | One meaningful sequence, the job moving through its stages. Otherwise small hover and focus effects. Respects reduced-motion settings |
| Navigation | New look only; checked against `navigation-baseline.json` |
| Themes | Light and dark both stay |
| Logo | Kept as it is. A simplified version for small sizes would help, as a separate decision |

---

## 5. New homepage

| # | Section | Purpose | Replaces |
|---|---|---|---|
| 1 | Hero | What it is, who it is for, Book a Demo, original freight image | Hero |
| 2 | Real product view | The actual staff dashboard, with a link to the video | Product video section |
| 3 | Follow one job | Six stages from enquiry to invoice | "Eight flows" and the pipeline |
| 4 | Every mode | Air, sea FCL and LCL, NVOCC, land and courier, customs, warehouse, linking to module pages | 20-module grid |
| 5 | Customer and vendor portals | Real portal screens and what each side can see | Part of "Three things" |
| 6 | Finance on the same job | Costing, invoices, receivables and payables | Part of "Three things" |
| 7 | Why KingFisher, with security | Four verified reasons | Why, comparison table, metrics |
| 8 | FAQ and demo form | Answer doubts, then a short form | Implementation, FAQ, contact |

A customer section goes between 6 and 7 only if decision 2 is confirmed.

**Draft hero copy**
- Heading: *Run every shipment from one job file.*
- Text: *KingFisher is freight forwarding software that connects quotations, operations, documents, customer portals and accounts.*
- Main button: *Book a Demo*, to `/contact`. Second button: *Explore the platform*, to `/platform`.

---

## 6. Other pages

All addresses stay the same.

| Group | Pages | Approach |
|---|---|---|
| Platform | Hub and 11 modules | One template: outcome, real screen, workflow, features, FAQ. Three layouts so pages do not feel identical |
| Solutions | Hub and 8 | Start with that operator's daily problem, then the relevant modules |
| Features | Hub and 10 | Short, task-focused pages |
| Portals | Hub and 2 | Built around the real portal screens |
| Company | About, Customers, Pricing, Careers, Contact | Rewrite; Customers describes operator types unless real stories are approved |
| Security | 1 | Keep the verified facts, remove the defensive tone |
| Resources | Hub, FAQ, Guides, Insights, Product updates | Remove internal notes; clearer reading layout |
| Legal | 4 | Design only. Wording needs your legal adviser |
| New | 404 page | Needed for SEO; not added to the navigation |

**Copy rules:** plain English, verified claims only, no em or en dashes (existing project rule), and one name in text: **KingFisher Technologies**, or KingFisher for short.

---

## 7. SEO and speed

- Create finished HTML for every page during the build, so search engines and social previews get real content. This uses React's own tools, with no framework change.
- Give each page its own title, description, canonical and social preview.
- Add `sitemap.xml`, `robots.txt`, a real 404 response, and structured data for organisation, site and breadcrumbs.
- Load each page's code only when needed; self-host fonts; serve images as WebP or AVIF with fixed sizes.
- Targets: LCP under 2.5 s in the same test, CLS under 0.1, Lighthouse 95 or higher for accessibility and SEO.

**Starting keyword themes**, not yet checked for search volume:

| Page | Theme |
|---|---|
| Home | freight forwarding software |
| Platform | freight management system, freight ERP |
| Air Freight / Sea Freight | air freight software / sea freight software |
| NVOCC | NVOCC software |
| Customs Clearance | customs clearance software |
| Finance & Accounts | freight accounting software |
| Customer portal | freight customer portal |

---

## 8. What I need from you

- Answers to section 1.
- Clean screenshots with sample data at 1920px or wider: staff dashboard, quotation, air job, sea job, invoice, tracking page. The current ones are 1600px wide, and the job screen is very dense.
- Images generated in ChatGPT, using the prompts from Step 4.
- Company facts, if you want them shown: founding year, office address, phone number, team.

## 9. Next steps

1. You approve this plan or ask for changes.
2. Step 4: image list and ChatGPT prompts.
3. Step 5: homepage, on a separate `redesign` branch. Nothing is pushed or deployed without your approval.
4. Step 6: homepage review with you before any other page starts.
