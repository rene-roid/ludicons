// Renders animated icons as a filmstrip PNG (one row per icon, one column per moment in time) using
// headless Chromium, with every animation paused at that exact time. Look at it before calling an
// animation done.
//
//   bun run filmstrip                      # all animated icons
//   bun run filmstrip alarm-clock,air-vent # just these
//   SIZE=110 bun run filmstrip air-vent    # bigger frames for detail
//   TIMES=0,100,200,400,800 bun run filmstrip airplay
//
// Output: .filmstrip/filmstrip.png (gitignored). Needs a Playwright Chromium in ~/.cache/ms-playwright
// (or CHROME=/path/to/chrome).
import { renderToString } from 'react-dom/server'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const root = join(import.meta.dir, '..')
const dir = join(root, 'src/icons/animated')
const outDir = process.env.OUTDIR ?? join(root, '.filmstrip')
mkdirSync(outDir, { recursive: true })

const only = process.argv[2]?.split(',')
const size = Number(process.env.SIZE ?? 56)
const times = (process.env.TIMES ?? '0,60,120,180,240,300,380,460,560,680,820,1100').split(',').map(Number)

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

const files = readdirSync(dir).filter((f) => f.endsWith('.tsx') && (!only || only.includes(f.replace('.tsx', '')))).sort()
if (!files.length) throw new Error(`No animated icons match ${only}`)
let rows = ''
for (const f of files) {
  const Icon = (await import(join(dir, f))).default
  // one render root per row so useId() gives every frame its own ids (masks, gradients)
  const cells = renderToString(
    <>
      {times.map((t) => (
        <td key={t} data-t={t}>
          <Icon size={size} animate />
        </td>
      ))}
    </>,
  )
  rows += `<tr><th>${f.replace('.tsx', '')}</th>${cells}</tr>`
}
const html = `<!doctype html><body style="margin:0;background:#fff;color:#111;font:12px system-ui">
<style>td{padding:14px 8px}</style><table style="border-collapse:collapse"><tr><th></th>${times.map((t) => `<th>${t}ms</th>`).join('')}</tr>${rows}</table>`
writeFileSync(join(outDir, 'filmstrip.html'), html)

const browser = await chromium.launch({ executablePath: findChrome() })
const page = await browser.newPage()
await page.goto('file://' + join(outDir, 'filmstrip.html'))
await page.evaluate(() => {
  for (const td of document.querySelectorAll<HTMLElement>('td[data-t]')) {
    for (const a of td.getAnimations({ subtree: true })) {
      a.pause()
      a.currentTime = Number(td.dataset.t)
    }
  }
})
await page.locator('table').screenshot({ path: join(outDir, 'filmstrip.png') })
await browser.close()
console.log(join(outDir, 'filmstrip.png'))
