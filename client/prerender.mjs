/**
 * Runs after the client and server builds and turns every address into a
 * finished HTML file that can be read without JavaScript.
 *  dist/index.html, dist/<route>.html   one file for each address in site-routes.json
 *  dist/404.html                        sent, with status 404, for any other address
 *  dist/robots.txt, dist/sitemap.xml
 * The build stops if a page has no title, description or H1, or repeats another page's.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(here, 'dist')
const ssrDir = path.join(here, 'dist-ssr')
const ssr = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const manifestFile = path.join(dist, '.vite', 'manifest.json')
const manifest = JSON.parse(await fs.readFile(manifestFile, 'utf8'))
const routes = JSON.parse(await fs.readFile(path.join(here, 'site-routes.json'), 'utf8'))

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

function head({ title, description, path: route }, jsonLd) {
  const url = route ? ssr.canonicalUrl(route) : ''
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    url ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    url ? `<meta property="og:url" content="${url}" />` : '',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(ssr.SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${ssr.SITE_URL}/social-share.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(ssr.SITE_NAME)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ')
}

/** Loads the page's own script and style files together with the main ones. */
function fileLinks(sources) {
  const js = new Set()
  const css = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk) throw new Error(`${key} is not in the build manifest`)
    if (chunk.isEntry || js.has(chunk.file)) return
    js.add(chunk.file)
    chunk.css?.forEach((file) => css.add(file))
    chunk.imports?.forEach(visit)
  }
  sources.forEach(visit)
  // Files the main script already loads are linked in the template.
  for (const list of [js, css]) for (const file of list) if (template.includes(file)) list.delete(file)
  return [
    ...[...css].map((file) => `<link rel="stylesheet" crossorigin href="/${file}" />`),
    ...[...js].map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
  ].join('\n    ')
}

const SLOT = /<!--page-meta-->[\s\S]*?<!--\/page-meta-->/
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
if (!SLOT.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the page-meta slot or the root element')
}
const themeScript = `<script>try{if(localStorage.getItem('kf-theme')==='dark')document.querySelector('.lf-page').className='lf-page lf-theme-dark'}catch(e){}</script>`

const seen = { title: new Map(), description: new Map() }
let bytes = 0

async function build(route, file) {
  const { html, meta } = await ssr.render(route)
  const h1 = html.match(/<h1/g)?.length ?? 0
  if (h1 !== 1) throw new Error(`${route} has ${h1} H1 headings`)
  if (!meta?.title || !meta.description) throw new Error(`${route} has no title or description`)
  if (route !== ssr.NOT_FOUND) {
    if (meta.path !== route) throw new Error(`${route} describes itself as ${meta.path}`)
    for (const key of ['title', 'description']) {
      const other = seen[key].get(meta[key])
      if (other) throw new Error(`${route} and ${other} have the same ${key}`)
      seen[key].set(meta[key], route)
    }
  }
  const page = template
    .replace(SLOT, () => head(meta, ssr.jsonLd(route)))
    .replace('</head>', () => `  ${fileLinks(ssr.pageSources(route))}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>\n    ${themeScript}`)
  const target = path.join(dist, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, page)
  bytes += page.length
}

// One at a time: rendering a page records its title and description.
for (const route of routes) await build(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
await build(ssr.NOT_FOUND, '404.html')

const urls = routes.map((r) => `  <url><loc>${ssr.canonicalUrl(r)}</loc></url>`).join('\n')
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await fs.writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${ssr.SITE_URL}/sitemap.xml\n`,
)
await fs.rm(ssrDir, { recursive: true, force: true })
await fs.rm(path.dirname(manifestFile), { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages and 404.html (average ${Math.round(bytes / (routes.length + 1) / 1024)} kB)`)
