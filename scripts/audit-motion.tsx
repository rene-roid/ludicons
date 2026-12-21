// Audits every frame of each animated icon for the three things that look broken on the site:
//
//  1. BLEED: ink that leaves the 24x24 frame. The svg clips at its viewBox, so a stroke that crosses the
//     edge gets sliced off (a cut-off cap, half a puff, a leg chopped at the border). Every frame of the
//     animation is rendered with overflow forced visible and any ink outside the frame is measured.
//     Icons that set `overflow: visible` on purpose (a lid popping off) show that ink on the site, so they
//     are reported as OVERFLOW with how far it reaches instead. Icons whose story is to leave through the
//     edge (big arrows travelling through the frame) opt out with a `// la-allow-clip: <reason>` comment.
//  2. SEAMS: the site loops the animation (play, rest 1s, play again), so the first frame and the last
//     frame both sit next to the static icon. START JUMP = frame 0 differs from rest (the icon teleports
//     into its pre-state when a play begins); END DIFFERS = the finished animation differs from rest (it
//     snaps when the animation ends). `bun run audit-ends` zooms into the end.
//
//  3. REDUCED MOTION: forcing playback should leave every animation disabled when the OS requests it.
//
//   bun run audit                      # all animated icons
//   bun run audit archive,armchair     # just these
//
// Output: a table on stdout and .filmstrip/audit-motion.png (per flagged icon: rest | frame 0 | worst
// bleed frame with the 24x24 frame outlined in red | last frame).
import { renderToString } from 'react-dom/server'
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const root = join(import.meta.dir, '..')
const dir = join(root, 'src/icons/animated')
const outDir = process.env.OUTDIR ?? join(root, '.filmstrip')
mkdirSync(outDir, { recursive: true })
const only = process.argv[2]?.split(',')
const S = 48 // icon size in px (2 px per icon unit)
const PAD = 40 // room around the frame to catch ink that leaves it
const STEP = 16 // ms between sampled frames
const unit = S / 24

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

const browser = await chromium.launch({ executablePath: findChrome() })
const page = await browser.newPage()
const reducedPage = await browser.newPage({ reducedMotion: 'reduce' })
const reducedFailures: string[] = []
type Result = { name: string; overflow: boolean; allowClip: string | null; bleed: number; bleedT: number; start: number; end: number; sheet: string }
const results: Result[] = []

for (const f of files) {
  const name = f.replace('.tsx', '')
  const src = readFileSync(join(dir, f), 'utf8')
  const overflow = /overflow:\s*visible/.test(src)
  const allowClip = src.match(/\/\/ la-allow-clip: (.*)/)?.[1] ?? null
  const Icon = (await import(join(dir, f))).default
  const markup = `<body>${renderToString(<Icon size={S} animate />)}</body>`
  await Promise.all([page.setContent(markup), reducedPage.setContent(markup)])
  if (await reducedPage.evaluate(() => document.getAnimations().length > 0)) reducedFailures.push(name)
  // first pass: how long does it run?
  const end = await page.evaluate(() =>
    Math.max(0, ...document.getAnimations().map((a) => Number(a.effect!.getComputedTiming().endTime))),
  )
  const times = [...Array(Math.ceil(end / STEP) + 1).keys()].map((i) => Math.min(end, i * STEP))
  times.push(Math.max(0, end - 1))
  const cells = renderToString(
    <>
      <div className="c" data-rest="1"><Icon size={S} /></div>
      {times.map((t, i) => (
        <div key={i} className="c" data-t={t}><Icon size={S} animate /></div>
      ))}
    </>,
  )
  const cw = S + PAD * 2
  await page.setViewportSize({ width: Math.min(16000, cw * (times.length + 1)), height: cw })
  await page.setContent(`<!doctype html><body style="margin:0;background:#fff;color:#000">
<style>.row{display:flex}.c{flex:none;width:${cw}px;height:${cw}px;display:flex;align-items:center;justify-content:center}.c svg{overflow:visible!important}</style>
<div class="row">${cells}</div>`)
  await page.evaluate(() => {
    for (const c of document.querySelectorAll<HTMLElement>('.c[data-t]')) {
      for (const a of c.getAnimations({ subtree: true })) {
        a.pause()
        a.currentTime = Number(c.dataset.t)
      }
    }
  })
  const shot = await page.screenshot()
  const r = await page.evaluate(
    async ({ b64, S, PAD, cw }) => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + b64
      await img.decode()
      const cv = document.createElement('canvas')
      cv.width = img.width
      cv.height = img.height
      const ctx = cv.getContext('2d', { willReadFrequently: true })!
      ctx.drawImage(img, 0, 0)
      const cells = [...document.querySelectorAll<HTMLElement>('.c')]
      const data = cells.map((_, i) => ctx.getImageData(i * cw, 0, cw, cw).data)
      // distance (px) of the farthest clearly-inked pixel outside the frame; 1px of anti-aliasing allowed
      const bleedOf = (d: Uint8ClampedArray) => {
        let worst = 0
        for (let y = 0; y < cw; y++)
          for (let x = 0; x < cw; x++) {
            if (d[(y * cw + x) * 4] > 110) continue
            const dx = Math.max(PAD - x, x - (PAD + S - 1), 0)
            const dy = Math.max(PAD - y, y - (PAD + S - 1), 0)
            worst = Math.max(worst, Math.max(dx, dy) - 1)
          }
        return worst
      }
      const diff = (a: Uint8ClampedArray, b: Uint8ClampedArray) => {
        let n = 0
        for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 64) n++
        return n
      }
      let bleed = 0
      let worstIdx = 1
      for (let i = 1; i < cells.length; i++) {
        const b = bleedOf(data[i])
        if (b > bleed) [bleed, worstIdx] = [b, i]
      }
      // sheet: rest | frame 0 | worst bleed frame (frame outlined) | last frame
      const sheet = document.createElement('canvas')
      sheet.width = cw * 4
      sheet.height = cw
      const sc = sheet.getContext('2d')!
      ;[0, 1, worstIdx, cells.length - 1].forEach((idx, k) => sc.putImageData(new ImageData(new Uint8ClampedArray(data[idx]), cw, cw), k * cw, 0))
      sc.strokeStyle = 'red'
      sc.lineWidth = 1
      for (let k = 0; k < 4; k++) sc.strokeRect(k * cw + PAD - 0.5, PAD - 0.5, S + 1, S + 1)
      return {
        bleed,
        bleedT: Number(cells[worstIdx].dataset.t),
        start: diff(data[0], data[1]),
        end: diff(data[0], data[cells.length - 1]),
        sheet: sheet.toDataURL(),
      }
    },
    { b64: shot.toString('base64'), S, PAD, cw },
  )
  results.push({ name, overflow, allowClip, ...r })
}
await browser.close()

let failures = 0
const flagged: Result[] = []
console.log('icon'.padEnd(38), 'bleed (units @ ms)'.padEnd(22), 'start  end')
for (const r of results) {
  const units = r.bleed / unit
  const problems: string[] = []
  if (units > 0) {
    if (r.overflow) problems.push(`OVERFLOW ${units.toFixed(1)}u (intentional)`)
    else if (r.allowClip) problems.push(`clips on purpose: ${r.allowClip}`)
    else problems.push('BLEED: cut off at the frame edge')
  }
  // a handful of anti-aliased pixels at 2x is sub-pixel at 24px
  if (r.start > 3) problems.push('START JUMP')
  if (r.end > 3) problems.push('END DIFFERS')
  const bad = problems.some((p) => /BLEED|START|END/.test(p))
  if (bad) failures++
  if (problems.length) flagged.push(r)
  const b = units > 0 ? `${units.toFixed(1)}u @ ${r.bleedT}ms` : '-'
  console.log(r.name.padEnd(38), b.padEnd(22), String(r.start).padStart(5), String(r.end).padStart(4), ' ', problems.join(', '))
}
if (flagged.length) {
  // stack the flagged rows into one sheet
  const p2 = await (await chromium.launch({ executablePath: findChrome() })).newPage()
  const html = flagged.map((r) => `<div style="display:flex;align-items:center;gap:8px;font:12px system-ui"><img src="${r.sheet}"><span>${r.name}</span></div>`).join('')
  await p2.setContent(`<body style="margin:0;background:#fff">${html}</body>`)
  await p2.screenshot({ path: join(outDir, 'audit-motion.png'), fullPage: true })
  await p2.context().browser()!.close()
  console.log(`\nsheet: ${join(outDir, 'audit-motion.png')}  (rest | frame 0 | worst bleed frame, frame in red | last frame)`)
}
if (reducedFailures.length) {
  console.error(`Animations still active with reduced motion: ${reducedFailures.join(', ')}`)
  process.exitCode = 1
}
if (failures) {
  console.error(`\n${failures} icon(s) with BLEED, START JUMP or END DIFFERS`)
  process.exit(1)
}
