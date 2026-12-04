// Pixel-diffs every animated icon's last animation frames against its static (rest) render, so a
// jump from the end of the animation back to the original icon can't slip through.
//
//   bun run audit-ends                     # all animated icons
//   bun run audit-ends angle,apple         # just these
//   SIZE=240 bun run audit-ends angle      # zoom in
//
// Output: a table on stdout and .filmstrip/audit.png (rest | last frame | diff vs last frame | diff vs
// held end; red = only in rest, blue = only in the animated frame).
import { renderToString } from 'react-dom/server'
import { existsSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const root = join(import.meta.dir, '..')
const dir = join(root, 'src/icons/animated')
const outDir = process.env.OUTDIR ?? join(root, '.filmstrip')
mkdirSync(outDir, { recursive: true })
const only = process.argv[2]?.split(',')
const size = Number(process.env.SIZE ?? 96)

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
// per icon: rest, then animated cells sampled relative to the end (ms before the end; 0 = finished, held by fill-mode)
const offsets = [-120, -60, -30, -16, -1, 0]
let body = ''
for (const f of files) {
  const Icon = (await import(join(dir, f))).default
  const cells = renderToString(
    <>
      <div className="c" data-kind="rest"><Icon size={size} /></div>
      {offsets.map((o) => (
        <div key={o} className="c" data-off={o}><Icon size={size} animate /></div>
      ))}
    </>,
  )
  body += `<div class="row" data-name="${f.replace('.tsx', '')}">${cells}</div>`
}
writeFileSync(join(outDir, 'audit.html'), `<!doctype html><body style="margin:0;background:#fff;color:#000">
<style>.row{display:flex}.c{width:${size + 32}px;height:${size + 32}px;display:flex;align-items:center;justify-content:center}</style>${body}`)

const browser = await chromium.launch({ executablePath: findChrome() })
const page = await browser.newPage({ viewport: { width: (size + 32) * 8, height: 800 } })
await page.goto('file://' + join(outDir, 'audit.html'))
await page.evaluate(() => {
  for (const c of document.querySelectorAll<HTMLElement>('.c[data-off]')) {
    const anims = c.getAnimations({ subtree: true })
    const end = Math.max(0, ...anims.map((a) => Number(a.effect!.getComputedTiming().endTime)))
    for (const a of anims) {
      a.pause()
      a.currentTime = Math.max(0, end + Number(c.dataset.off))
    }
  }
})
const shot = await page.screenshot({ fullPage: true })
const results = await page.evaluate(async (b64) => {
  const img = new Image()
  img.src = 'data:image/png;base64,' + b64
  await img.decode()
  const cv = document.createElement('canvas')
  cv.width = img.width
  cv.height = img.height
  const ctx = cv.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const px = (el: Element) => {
    const r = el.getBoundingClientRect()
    return ctx.getImageData(r.left + scrollX, r.top + scrollY, r.width, r.height).data
  }
  // diff sheet: rest | last frame (-1ms) | diff vs last frame | diff vs held end (red = only in rest, blue = only in the animated frame)
  const rows = [...document.querySelectorAll('.row')]
  const cw = (rows[0].querySelector('.c') as HTMLElement).offsetWidth
  const sheet = document.createElement('canvas')
  sheet.width = cw * 4
  sheet.height = cw * rows.length
  const sc = sheet.getContext('2d')!
  rows.forEach((row, y) => {
    const els = [...row.querySelectorAll('.c')]
    const rest = px(els[0])
    const last = px(els[els.length - 2])
    const held = px(els[els.length - 1])
    const put = (d: Uint8ClampedArray, x: number) => sc.putImageData(new ImageData(new Uint8ClampedArray(d), cw, cw), x * cw, y * cw)
    put(rest, 0)
    put(last, 1)
    ;[last, held].forEach((other, k) => {
      const diff = new Uint8ClampedArray(rest.length)
      for (let i = 0; i < rest.length; i += 4) {
        const a = 255 - rest[i], b = 255 - other[i]
        diff[i] = 255 - Math.max(0, b - a) - Math.min(a, b) / 4
        diff[i + 1] = 255 - Math.abs(a - b) - Math.min(a, b) / 4
        diff[i + 2] = 255 - Math.max(0, a - b) - Math.min(a, b) / 4
        diff[i + 3] = 255
      }
      put(diff, 2 + k)
    })
  })
  ;(window as any).sheet = sheet.toDataURL()
  return rows.map((row) => {
    const [rest, ...cells] = [...row.querySelectorAll('.c')].map(px)
    return {
      name: (row as HTMLElement).dataset.name,
      diffs: cells.map((d) => {
        let n = 0
        let max = 0
        for (let i = 0; i < d.length; i += 4) {
          const dv = Math.abs(d[i] - rest[i])
          if (dv > 64) n++
          max = Math.max(max, dv)
        }
        return { n, max }
      }),
    }
  })
}, shot.toString('base64'))
writeFileSync(join(outDir, 'audit.png'), Buffer.from((await page.evaluate(() => (window as any).sheet)).split(',')[1], 'base64'))
await browser.close()
console.log(`offsets from end (ms): ${offsets.join(' ')}   (pixels clearly differing from rest at ${size}px / max channel delta)`)
for (const r of results) {
  // edge anti-aliasing shifts by less than a quarter of a pixel value and is invisible; count only clear
  // differences, and a handful of them at 4x size is still sub-pixel at 24px
  const flag = r.diffs.slice(-2).some((d) => d.n > 4) ? '  <-- END DIFFERS' : ''
  console.log(r.name.padEnd(38), r.diffs.map((d) => `${d.n}/${d.max}`.padStart(8)).join(' '), flag)
}
