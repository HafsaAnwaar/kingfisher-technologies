import compression from 'compression'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { leadInputSchema, saveLead } from './leads.js'
import { getMailTargets, notifyLead } from './mail.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '../..')
dotenv.config({ path: path.join(repoRoot, '.env') })
dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 4000
const clientOrigin = process.env.CLIENT_ORIGIN || true
// Turn on only after checking that the hosting proxy passes the original address on. If it does not, this would loop.
const redirectToWww = process.env.REDIRECT_TO_WWW === 'true'
const clientDist = path.resolve(__dirname, '../../client/dist')

app.disable('x-powered-by')
app.use(compression())
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'SAMEORIGIN')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

app.use(cors({ origin: clientOrigin }))
app.use(express.json({ limit: '32kb' }))

app.use((error: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: 'Invalid JSON' })
    return
  }
  next(error)
})

app.get('/api/health', (_req, res) => {
  // Keep this fast and dependency-free — Render fails the deploy if health checks time out.
  res.status(200).json({ ok: true, mail: getMailTargets() })
})

app.post('/api/leads', async (req, res) => {
  const parsed = leadInputSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid demo request' })
    return
  }

  try {
    const lead = await saveLead(parsed.data)
    try {
      const mail = await notifyLead(lead)
      res.status(201).json({ id: lead.id, mailed: true, channel: mail.channel, to: mail.to })
    } catch (mailError) {
      console.error('Lead saved but email failed:', mailError)
      res.status(201).json({
        id: lead.id,
        mailed: false,
        warning: 'Email delivery failed',
      })
    }
  } catch (error) {
    console.error('Lead save failed:', error)
    res.status(500).json({ error: 'Could not save your request' })
  }
})

if (fs.existsSync(clientDist)) {
  // One address for each page: www, no trailing slash, no .html.
  app.get(/^\/(?!api\/)/, (req, res, next) => {
    const query = req.originalUrl.slice(req.path.length)
    const wanted = req.path.replace(/\/{2,}/g, '/').replace(/(\/index)?\.html$/, '').replace(/(.)\/+$/, '$1') || '/'
    if (redirectToWww && req.hostname === 'kingfishertec.com') {
      res.redirect(301, `https://www.kingfishertec.com${wanted}${query}`)
    } else if (wanted === req.path && wanted !== wanted.toLowerCase() && fs.existsSync(path.join(clientDist, `${wanted.toLowerCase()}.html`))) {
      // Addresses typed with capital letters.
      res.redirect(301, wanted.toLowerCase() + query)
    } else if (wanted !== req.path) {
      res.redirect(301, wanted + query)
    } else {
      next()
    }
  })

  // Every page is a finished HTML file made by the build (client/prerender.mjs).
  app.get(/^\/[a-z0-9/-]*$/, (req, res, next) => {
    const file = path.join(clientDist, req.path === '/' ? 'index.html' : `${req.path}.html`)
    if (req.path === '/404' || !fs.existsSync(file)) {
      next()
      return
    }
    res.setHeader('Cache-Control', 'no-cache')
    res.sendFile(file)
  })

  app.use(
    express.static(clientDist, {
      index: false,
      redirect: false,
      setHeaders(res, file) {
        const name = path.relative(clientDist, file)
        // Built files get a new name when they change. Pictures keep theirs.
        if (/^(assets|fonts)[\\/]/.test(name)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
        else if (/^media[\\/]/.test(name)) res.setHeader('Cache-Control', 'public, max-age=2592000')
        else res.setHeader('Cache-Control', 'public, max-age=3600')
      },
    }),
  )

  app.get(/^\/(?!api\/)/, (_req, res) => {
    res.status(404).setHeader('Cache-Control', 'no-cache')
    res.sendFile(path.join(clientDist, '404.html'))
  })
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Kingfisher listening on http://0.0.0.0:${port}`)
  if (fs.existsSync(clientDist)) {
    console.log(`Serving client from ${clientDist}`)
  } else {
    console.warn(`Client build missing at ${clientDist} — run npm run build`)
  }
})
