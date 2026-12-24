// Renders a critique sheet for animated icons: one row per icon with
//   1. TRUE SIZE: the static icon and 8 frames at 24px, exactly as small as it is on the site
//   2. TRAIL: every frame of the play overlaid (onion skin) with the 24x24 frame in red and overflow
//      forced visible, so the whole envelope of the motion is visible at once: parts sliced by the edge,
//      parts colliding, props touching the icon, pivots in the wrong place
//   3. FRAMES: 12 frames spread over the icon's own duration plus the last one, each labelled with its
//      time, at a bigger size, with the frame faintly outlined and the site's clipping kept
//   4. REST: the static icon for comparison with the last frame
//
//   bun run critique-sheet archive,armchair
//   SIZE=96 OUT=/tmp/x.png bun run critique-sheet archive   # OUT avoids clobbering a shared sheet
//   SAFARI=1 bun run critique-sheet archive   # drops animations of the CSS `d` property, which Safari ignores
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
const S = Number(process.env.SIZE ?? 72)
const OUT = process.env.OUT ?? join(outDir, 'critique.png')
const FRAMES = 12
const TRAIL = 24

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME
  const cache = join(homedir(), '.cache/ms-playwright')
  for (const d of existsSync(cache) ? readdirSync(cache).sort().reverse() : []) {
    for (const bin of ['chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      if (existsSync(join(cache, d, bin))) return join(cache, d, bin)
    }
  }
  throw new Error('No Chromium found')
}

const files = readdirSync(dir).filter((f) => f.endsWith('.tsx') && (!only || only.includes(f.replace('.tsx', '')))).sort()
if (!files.length) throw new Error(`No animated icons match ${only}`)
const fracs = (n: number) => [...Array(n).keys()].map((i) => i / n)

let rows = ''
for (const f of files) {
  const name = f.replace('.tsx', '')
  const Icon = (await import(join(dir, f))).default
  // one render root per row so useId() gives every copy its own mask/clip ids
  const html = renderToString(
    <>
      <td className="true">
        <Icon size={24} />
        {fracs(8).map((fr, i) => (
          <span key={i} className="a" data-frac={fr}><Icon size={24} animate /></span>
        ))}
      </td>
      <td>
        <div className="trail" style={{ width: S, height: S }}>
          {[...fracs(TRAIL), 1].map((fr, i) => (
            <span key={i} className="a" data-frac={fr}><Icon size={S} animate /></span>
          ))}
          <i className="box" />
        </div>
      </td>
      {[...fracs(FRAMES), 1].map((fr, i) => (
        <td key={i}>
          <div className="frame" style={{ width: S, height: S }}>
            <span className="a" data-frac={fr}><Icon size={S} animate /></span>
          </div>
          <small data-label={fr} />
        </td>
      ))}
      <td>
        <div className="frame" style={{ width: S, height: S }}><Icon size={S} /></div>
        <small>rest</small>
      </td>
    </>,
  )
  const shown = process.env.SAFARI ? html.replace(/\bd:\s*path\([^)]*\);?/g, '') : html
  rows += `<tr data-name="${name}"><th>${name}<br><small class="dur"></small></th>${shown}</tr>`
}

const page = await (await chromium.launch({ executablePath: findChrome() })).newPage()
await page.setContent(`<!doctype html><body style="margin:0;background:#fff;color:#111;font:11px system-ui">
<style>
  td,th{padding:10px 6px;text-align:center;vertical-align:middle} th{text-align:right;max-width:120px}
  td small,th small{display:block;color:#777;margin-top:4px}
  .true{white-space:nowrap} .true svg{margin:0 2px}
  .trail{position:relative;margin:${S / 3}px} .trail .a{position:absolute;inset:0;opacity:.16}
  .trail svg{overflow:visible!important;display:block}
  .trail .box{position:absolute;inset:0;outline:1px solid #e00;pointer-events:none}
  .frame{position:relative;outline:1px dashed rgba(220,0,0,.35)} .frame svg{display:block}
</style><table>${rows}</table>`)
await page.evaluate(() => {
  for (const row of document.querySelectorAll<HTMLElement>('tr[data-name]')) {
    const anims = row.getAnimations({ subtree: true })
    const end = Math.max(0, ...anims.map((a) => Number(a.effect!.getComputedTiming().endTime)))
    row.querySelector('.dur')!.textContent = `${Math.round(end)}ms`
    for (const el of row.querySelectorAll<HTMLElement>('[data-frac]')) {
      const t = Math.min(end, Number(el.dataset.frac) * end)
      for (const a of el.getAnimations({ subtree: true })) {
        a.pause()
        a.currentTime = t
      }
    }
    for (const el of row.querySelectorAll<HTMLElement>('[data-label]')) el.textContent = `${Math.round(Number(el.dataset.label) * end)}ms`
  }
})
await page.locator('table').screenshot({ path: OUT })
await page.context().browser()!.close()
console.log(OUT)
