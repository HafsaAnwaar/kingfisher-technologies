// Makes the short homepage videos from the real screens in design-assets/screens.
// Usage: node tools/home-videos/render.mjs <ffmpeg path> <folder with node_modules/playwright> <chrome path> name [name...]
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
const [ffmpeg, pw, exe, ...names] = process.argv.slice(2)
const { chromium } = createRequire(path.join(pw, 'package.json'))('playwright')
const here = path.dirname(fileURLToPath(import.meta.url))
const FPS = 25
const b = await chromium.launch({ executablePath: exe })
for (const n of names) {
  const g = await b.newPage({ viewport: { width: 1280, height: 800 } })
  await g.goto(pathToFileURL(path.join(here, 'scene.html')).href)
  const len = await g.evaluate((n) => window.load(n), n)
  const out = path.join(here, '../../client/public/media/clips', `${n}.mp4`)
  const f = spawn(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', `${FPS}`, '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '29', '-pix_fmt', 'yuv420p', '-tune', 'animation', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] })
  for (let i = 0; i < len * FPS; i++) {
    await g.evaluate((t) => window.draw(t), i / FPS)
    const p = await g.screenshot({ type: 'jpeg', quality: 95 })
    if (!f.stdin.write(p)) await new Promise((r) => f.stdin.once('drain', r))
  }
  f.stdin.end()
  await new Promise((r) => f.on('close', r))
  console.log(n, len.toFixed(1), 's')
  await g.close()
}
await b.close()
