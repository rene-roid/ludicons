// Renders the site's raster images into public/ from the vector sources, in headless Chromium:
//
//   og.png                   1200x630 social card (link previews), from the README hero (assets/readme/hero-dark.svg)
//   apple-touch-icon.png     180x180, icon-192.png, icon-512.png and favicon.ico, from public/icon.svg
//
//   bun run brand            (run `bun run readme` first if the hero's icon count should be current)
//
// Needs a Playwright Chromium in ~/.cache/ms-playwright (or CHROME=/path/to/chrome).
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const root = join(import.meta.dir, '..')
const pub = join(root, 'public')

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME
  const cache = join(homedir(), '.cache/ms-playwright')
  for (const d of existsSync(cache) ? readdirSync(cache).sort().reverse() : []) {
    for (const bin of ['chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      if (existsSync(join(cache, d, bin))) return join(cache, d, bin)
    }
  }
  throw new Error('No Chromium found: run `bunx playwright install chromium-headless-shell` or set CHROME=')
}

const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
const hero = readFileSync(join(root, 'assets/readme/hero-dark.svg'), 'utf8')
const icon = readFileSync(join(pub, 'icon.svg'), 'utf8')

const browser = await chromium.launch({ executablePath: findChrome() })

async function shot(html: string, width: number, height: number, wait = 0, transparent = false) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(`<!doctype html><style>html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}</style>${html}`)
  await page.waitForTimeout(wait)
  const png = await page.screenshot({ type: 'png', omitBackground: transparent })
  await page.close()
  return png
}

// the hero card, centred on its own background with the site's address under it. The icons are caught
// 1.2 s into their loop, mid-animation, so the card looks alive in a feed.
const og = await shot(
  `<body style="background:#0b0b0e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;font:500 26px -apple-system,'Segoe UI',Inter,Helvetica,Arial,sans-serif;color:#a1a1aa">
    <img src="${dataUri(hero)}" width="1120" height="385" alt="">
    <div>ludicons.vercel.app</div>
  </body>`,
  1200,
  630,
  1200,
)
writeFileSync(join(pub, 'og.png'), og)

// app icons: the rounded tile on a full-bleed square of the same purple, since iOS rounds its own corners
// and would show the SVG's transparent corners as black
const tile = (size: number) =>
  shot(`<body style="background:#6d4aff"><img src="${dataUri(icon)}" width="${size}" height="${size}" style="display:block" alt=""></body>`, size, size)
const plain = (size: number) =>
  shot(`<body><img src="${dataUri(icon)}" width="${size}" height="${size}" style="display:block" alt=""></body>`, size, size, 0, true)

writeFileSync(join(pub, 'apple-touch-icon.png'), await tile(180))
writeFileSync(join(pub, 'icon-192.png'), await tile(192))
writeFileSync(join(pub, 'icon-512.png'), await tile(512))

// favicon.ico: a single 32x32 PNG inside an ICO container, for browsers and tools that only ask for /favicon.ico
const fav = await plain(32)
const ico = Buffer.alloc(22)
ico.writeUInt16LE(0, 0) // reserved
ico.writeUInt16LE(1, 2) // type: icon
ico.writeUInt16LE(1, 4) // one image
ico.writeUInt8(32, 6) // width
ico.writeUInt8(32, 7) // height
ico.writeUInt8(0, 8) // no palette
ico.writeUInt8(0, 9) // reserved
ico.writeUInt16LE(1, 10) // colour planes
ico.writeUInt16LE(32, 12) // bits per pixel
ico.writeUInt32LE(fav.length, 14) // image size
ico.writeUInt32LE(22, 18) // image offset
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([ico, fav]))

await browser.close()
console.log('brand: wrote og.png, apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico to public/')
