# SEO check of the live homepage, 1 January 2027

Page: https://www.kingfishertec.com/ (the `#top` part is ignored by search engines).
Compared with the redesigned homepage, which is on this computer only and not live.

| Check | Live site now | Redesigned site |
|---|---|---|
| Page title | "KINGFISHER", the same on all 51 pages | "Freight Forwarding Software \| KingFisher Technologies", different on every page |
| Description | One general sentence, the same on all 51 pages | Written for each page |
| Main heading (H1) | "Move Freight. Move Business." Does not say what is sold | "Freight Forwarding Software for Air, Sea and Land" |
| Text in the page before scripts run | None (empty page) | About 1,950 words |
| robots.txt | Missing: the address returns the homepage (25 errors) | Present |
| sitemap.xml | Missing: the address returns the homepage | Present, 51 pages |
| Wrong addresses | Return "200 OK" with the normal page | Real 404 page |
| Main address tag (canonical) | None | On every page |
| Social sharing preview | None | On every page |
| Structured data | None | Organization and WebSite |
| Without www | `kingfishertec.com` opens as a second copy of the site | Can redirect to www (see below) |
| Images with alt text | All | All |
| Lighthouse phone: speed / accessibility / best practices / SEO | 72 / 97 / 100 / 92 | 88 to 96 / 100 / 100 / 100 |
| Lighthouse desktop | 94 / 97 / 100 / 92 | 100 / 100 / 100 / 100 |
| Main content shown on a phone | 4.3 s | 2.7 to 2.8 s |

The live site was measured over the internet and the new one on this computer, so the speed figures are a guide, not an exact comparison. Phone scores of the new site vary with how busy the computer is; a few runs during heavy work were lower.

## Most important problems on the live site

1. Every page has the same title and description, so Google cannot tell the pages apart.
2. The page is empty until scripts run. Google can often run scripts, but later and less reliably. Many social and AI tools do not.
3. No sitemap or robots.txt, and wrong addresses look like real pages.
4. The title and main heading never say "freight forwarding software".
5. The site opens both with and without www, which splits its value.

One web search for the company name and product did not show the site. That is a sign, not proof. Google Search Console shows what is really indexed.

## At launch

- Set `REDIRECT_TO_WWW=true` on the server so the address without www redirects.
- Add the site to Google Search Console and submit `https://www.kingfishertec.com/sitemap.xml`.
- Measure speed again on the real server.

## Backup of the live site

`backup/live-site-2027-01-01/`: see its `README.md`. The source code is in `backup/pre-redesign/`.
