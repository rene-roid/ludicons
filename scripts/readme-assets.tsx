// Builds the animated SVGs the README shows (assets/readme/*.svg) and refreshes the progress numbers in
// README.md. Runs by itself from the pre-commit hook (.githooks/pre-commit) on any commit that touches an
// icon, so it counts icons in git's index (committed or staged) and never untracked work in progress. Every animated icon is rendered in headless Chromium, its CSS animations are read back with
// the Web Animations API, and each one is rewritten as an infinite loop (action, then a rest on the
// static icon), so the icons keep playing inside a plain <img> on GitHub, where nothing can be hovered.
//
//   bun run readme
//
// Needs a Playwright Chromium in ~/.cache/ms-playwright (or CHROME=/path/to/chrome).
import { renderToString } from 'react-dom/server'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const root = join(import.meta.dir, '..')
const animatedDir = join(root, 'src/icons/animated')
const outDir = join(root, 'assets/readme')
mkdirSync(outDir, { recursive: true })

const { version, icons } = JSON.parse(readFileSync(join(root, 'src/generated/icons.json'), 'utf8')) as {
  version: string
  icons: { name: string }[]
}
const allNames = icons.map((i) => i.name)
// icons in git's index (committed or being committed), so untracked work in progress never lands in the README
const committed = Bun.spawnSync(['git', 'ls-files', 'src/icons/animated'], { cwd: root }).stdout.toString()
const done = committed
  .split('\n')
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => f.replace(/^.*\/|\.tsx$/g, ''))
  .sort((a, b) => allNames.indexOf(a) - allNames.indexOf(b))
const total = allNames.length
const pct = (done.length / total) * 100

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

// ---------------------------------------------------------------------------------------------------------
// 1. Extract every icon's markup, CSS and animations

type Frame = { offset: number; easing: string; props: Record<string, string> }
type Anim = { delay: number; duration: number; iterations: number; direction: string; frames: Frame[] }
type Extracted = { name: string; css: string; inner: string; rootClass: string; rootA: string | null; anims: Anim[] }

const html = `<!doctype html><body>${(
  await Promise.all(
    done.map(async (name) => {
      const Icon = (await import(join(animatedDir, `${name}.tsx`))).default
      return `<div data-icon="${name}">${renderToString(<Icon size={24} animate />)}</div>`
    }),
  )
).join('')}</body>`

const browser = await chromium.launch({ executablePath: findChrome() })
const page = await browser.newPage()
await page.setContent(html)
const extracted: Extracted[] = await page.evaluate(() =>
  [...document.querySelectorAll<HTMLElement>('[data-icon]')].map((wrap) => {
    const svg = wrap.querySelector('svg')!
    const anims = svg.getAnimations({ subtree: true }).map((a, k) => {
      const effect = a.effect as KeyframeEffect
      ;(effect.target as Element).setAttribute('data-a', String(k))
      const t = effect.getComputedTiming()
      return {
        delay: Number(t.delay),
        duration: Number(t.duration),
        iterations: Number(t.iterations),
        direction: String(t.direction),
        frames: effect.getKeyframes().map((f) => {
          const props: Record<string, string> = {}
          for (const [p, v] of Object.entries(f)) {
            if (['offset', 'computedOffset', 'easing', 'composite'].includes(p)) continue
            props[p.startsWith('--') ? p : p.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)] = String(v)
          }
          return { offset: Number(f.computedOffset), easing: f.easing ?? 'linear', props }
        }),
      }
    })
    svg.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    const style = svg.querySelector('style')!
    const css = style.textContent ?? ''
    style.remove()
    const rootClass = [...svg.classList].filter((c) => c !== 'la-on').join(' ')
    return { name: wrap.dataset.icon!, css, inner: svg.innerHTML, rootClass, rootA: svg.getAttribute('data-a'), anims }
  }),
)

const byName = new Map(extracted.map((e) => [e.name, e]))
const playTime = (e: Extracted) => Math.max(0, ...e.anims.map((a) => a.delay + a.duration * a.iterations))

// One looping @keyframes per animation: the original timeline squeezed into [0, playTime] of a cycle that
// lasts `cycle` ms; the rest of the cycle holds the static icon (start and end frames match it).
function loopCss(e: Extracted, cycle: number, tag: string) {
  const cls = `L-${tag}-${e.name}`
  let css = ''
  e.anims.forEach((a, k) => {
    const frames: Frame[] = []
    for (let i = 0; i < a.iterations; i++) {
      const reverse = a.direction === 'reverse' || (a.direction === 'alternate' && i % 2) || (a.direction === 'alternate-reverse' && !(i % 2))
      const pass = reverse ? [...a.frames].reverse().map((f) => ({ ...f, offset: 1 - f.offset })) : a.frames
      for (const f of pass) frames.push({ ...f, offset: (a.delay + (i + f.offset) * a.duration) / cycle })
    }
    const first = frames[0]
    const last = frames.at(-1)!
    if (first.offset > 0) frames.unshift({ ...first, offset: 0, easing: 'linear' })
    if (last.offset < 1) frames.push({ ...last, offset: 1, easing: 'linear' })
    const name = `${cls}-${k}`
    css += `@keyframes ${name}{${frames
      .map((f) => `${+(f.offset * 100).toFixed(4)}%{${Object.entries(f.props).map(([p, v]) => `${p}:${v};`).join('')}animation-timing-function:${f.easing}}`)
      .join('')}}`
    css += `.${cls}[data-a="${k}"],.${cls} [data-a="${k}"]{animation:${name} ${cycle}ms linear var(--d,0ms) infinite}`
  })
  return { cls, css }
}

// ---------------------------------------------------------------------------------------------------------
// 2. Compose the SVGs

type Theme = { bg: string; card: string; border: string; fg: string; muted: string; faint: string }
const themes: Record<'light' | 'dark', Theme> = {
  light: { bg: '#fafafa', card: '#ffffff', border: '#e4e4e7', fg: '#18181b', muted: '#71717a', faint: '#d4d4d8' },
  dark: { bg: '#0b0b0e', card: '#15151a', border: '#26262d', fg: '#f4f4f5', muted: '#a1a1aa', faint: '#3f3f46' },
}
const rainbow = ['#ff3b3b', '#ff9f1c', '#ffe14d', '#3ddc84', '#2ec4f1', '#6c5ce7', '#e056fd', '#ff3b3b']
const font = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif`
const fmt = (n: number) => n.toLocaleString('en-US')

// a rainbow that flows sideways forever (SMIL, which GitHub's <img> renders)
const rainbowGradient = (id: string, x1: number, x2: number, dur = 6) => `
<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0" spreadMethod="repeat">
  ${rainbow.map((c, i) => `<stop offset="${(i / (rainbow.length - 1)).toFixed(3)}" stop-color="${c}"/>`).join('')}
  <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="${x2 - x1} 0" dur="${dur}s" repeatCount="indefinite"/>
</linearGradient>`

function iconUse(e: Extracted, cls: string, x: number, y: number, size: number, delay: number, color: string) {
  return `<svg class="${e.rootClass} ${cls}"${e.rootA ? ` data-a="${e.rootA}"` : ''} x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:${color};--d:${Math.round(delay)}ms;overflow:visible">${e.inner}</svg>`
}

const reducedMotion = `@media (prefers-reduced-motion: reduce){*{animation:none!important}}`

// -- hero: wordmark on the left, a wall of icons rippling on the right
const heroPicks = [
  'alarm-clock', 'airplay', 'anvil', 'archive', 'armchair',
  'apple', 'ambulance', 'anchor', 'amphora', 'antenna',
  'aperture', 'air-vent', 'alarm-smoke', 'arrow-big-up', 'astroid',
  'activity', 'archive-x', 'app-window-mac-plus', 'arrow-down-to-line', 'asterisk',
]
function hero(t: Theme) {
  const W = 960, H = 330
  const picks = [...heroPicks.filter((n) => byName.has(n)), ...done.filter((n) => !heroPicks.includes(n))].slice(0, 20)
  const cols = 5, tile = 60, gap = 12
  const gx = W - 48 - (cols * tile + (cols - 1) * gap)
  const gy = (H - (4 * tile + 3 * gap)) / 2
  const cycle = Math.max(...picks.map((n) => playTime(byName.get(n)!))) + 1400
  const pillText = `${fmt(done.length)} / ${fmt(total)} icons and counting`
  let css = reducedMotion
  let tiles = ''
  picks.forEach((n, i) => {
    const e = byName.get(n)!
    const { cls, css: c } = loopCss(e, cycle, 'h')
    css += e.css + c
    const col = i % cols, row = Math.floor(i / cols)
    const x = gx + col * (tile + gap), y = gy + row * (tile + gap)
    tiles += `<rect x="${x + 0.75}" y="${y + 0.75}" width="${tile - 1.5}" height="${tile - 1.5}" rx="15" fill="${t.card}" stroke="url(#rb-grid)" stroke-width="1.5"/>`
    tiles += iconUse(e, cls, x + 15, y + 15, 30, (col + row) * 140, t.fg)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${font}">
<title>Ludicons: every Lucide icon, hand-animated</title>
<defs>
  ${rainbowGradient('rb-word', 200, 480)}
  ${rainbowGradient('rb-grid', gx, gx + 420, 8)}
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="${t.border}"/></pattern>
  <radialGradient id="glow"><stop offset="0" stop-color="#e056fd" stop-opacity=".22"/><stop offset="1" stop-color="#e056fd" stop-opacity="0"/></radialGradient>
  <radialGradient id="glow2"><stop offset="0" stop-color="#2ec4f1" stop-opacity=".18"/><stop offset="1" stop-color="#2ec4f1" stop-opacity="0"/></radialGradient>
  <clipPath id="card"><rect width="${W}" height="${H}" rx="24"/></clipPath>
</defs>
<style>${css}</style>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="${t.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <circle cx="${gx + 170}" cy="40" r="260" fill="url(#glow)"/>
  <circle cx="120" cy="${H}" r="240" fill="url(#glow2)"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="none" stroke="${t.border}"/>
<g transform="translate(56 0)">
  <rect y="58" width="${pillText.length * 7.6 + 44}" height="28" rx="14" fill="${t.card}" stroke="${t.border}"/>
  <circle cx="16" cy="72" r="4" fill="#3ddc84"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle>
  <text x="28" y="77" font-size="13" font-weight="600" fill="${t.muted}">${pillText}</text>
  <text y="190" font-size="92" font-weight="800" letter-spacing="-3.5"><tspan fill="${t.fg}">lud</tspan><tspan fill="url(#rb-word)">icons</tspan></text>
  <text y="248" font-size="16" fill="${t.muted}">Lucide icons, at play. Every one hand-animated.</text>
  <text y="272" font-size="16" fill="${t.muted}">One self-contained React file each. CSS only, zero deps.</text>
</g>
${tiles}
</svg>`
}

// -- progress: count, rainbow bar with the newest icon riding its tip, A–Z ruler, belt of every icon
function progress(t: Theme) {
  const W = 960, H = 290, pad = 48
  const barX = pad, barW = W - 2 * pad, barY = 116, barH = 14
  const fillW = Math.max((done.length / total) * barW, barH)
  const tipX = barX + fillW
  let css = reducedMotion

  // the newest icon rides the tip of the bar
  const newest = byName.get(done.at(-1)!)!
  const rider = loopCss(newest, playTime(newest) + 900, 'r')
  css += newest.css + rider.css

  // A–Z ruler: a tick where each letter's icons begin, the letter centred on its stretch of the bar
  let ruler = ''
  const letters = [...new Set(allNames.map((n) => n[0]))]
  const nextName = allNames.find((n) => !done.includes(n))
  for (const L of letters) {
    const first = allNames.findIndex((n) => n[0] === L)
    const count = allNames.filter((n) => n[0] === L).length
    const x = barX + (first / total) * barW
    const w = (count / total) * barW
    const allDone = allNames.filter((n) => n[0] === L).every((n) => done.includes(n))
    const current = nextName?.[0] === L
    const color = current ? '#ff3b3b' : allDone ? t.fg : t.muted
    if (first) ruler += `<line x1="${x}" x2="${x}" y1="${barY + barH + 7}" y2="${barY + barH + 12}" stroke="${t.faint}" stroke-width="1.5" stroke-linecap="round"/>`
    if (w >= 9) ruler += `<text x="${x + w / 2}" y="${barY + barH + 27}" text-anchor="middle" font-size="11" font-weight="${current ? 800 : 600}" fill="${color}">${L.toUpperCase()}</text>`
  }

  // belt: every animated icon, scrolling forever, each one playing on its own clock
  const tile = 48, pitch = 58, beltY = 198
  const beltLen = done.length * pitch
  let belt = ''
  // the list, then just enough of its start again to fill the view when the belt wraps around
  const wrap = Math.ceil(W / pitch) + 1
  for (let rep = 0; rep < 2; rep++) {
    done.forEach((n, i) => {
      if (rep && i >= wrap) return
      const e = byName.get(n)!
      const cycle = playTime(e) + 1100 + ((i * 397) % 900)
      const { cls, css: c } = loopCss(e, cycle, 'b')
      if (rep === 0) css += e.css + c
      const x = (rep * done.length + i) * pitch
      belt += `<rect x="${x + 0.75}" y="${beltY + 0.75}" width="${tile - 1.5}" height="${tile - 1.5}" rx="13" fill="${t.card}" stroke="url(#rb-belt)" stroke-width="1.5"/>`
      belt += iconUse(e, cls, x + 12, beltY + 12, 24, -((i * 613) % cycle), t.fg)
    })
  }
  css += `@keyframes belt{to{transform:translateX(-${beltLen}px)}}.belt{animation:belt ${(beltLen / 38).toFixed(1)}s linear infinite}`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${font}">
<title>${fmt(done.length)} of ${fmt(total)} Lucide icons animated (${pct.toFixed(1)}%)</title>
<defs>
  ${rainbowGradient('rb-bar', barX, barX + 300, 3)}
  ${rainbowGradient('rb-pct', W - pad - 140, W - pad)}
  ${rainbowGradient('rb-belt', 0, 700, 10)}
  <linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".07" stop-color="#fff"/><stop offset=".93" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="belt-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect x="1" y="${beltY - 10}" width="${W - 2}" height="${tile + 20}" fill="url(#fade)"/></mask>
  <linearGradient id="shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="fill"><rect x="${barX}" y="${barY}" width="${fillW}" height="${barH}" rx="${barH / 2}"/></clipPath>
</defs>
<style>${css}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="${t.bg}" stroke="${t.border}"/>
<text x="${pad}" y="52" font-size="12" font-weight="700" letter-spacing="2" fill="${t.muted}">PROGRESS</text>
<text x="${pad}" y="94" fill="${t.fg}"><tspan font-size="40" font-weight="800" letter-spacing="-1">${fmt(done.length)}</tspan><tspan font-size="18" font-weight="500" fill="${t.muted}" dx="8">/ ${fmt(total)} icons animated</tspan></text>
<text x="${W - pad}" y="94" text-anchor="end" font-size="40" font-weight="800" letter-spacing="-1" fill="url(#rb-pct)">${pct.toFixed(1)}%</text>
<text x="${W - pad}" y="52" text-anchor="end" font-size="12" font-weight="600" fill="${t.muted}">next up: ${nextName ?? 'nothing, all done!'}</text>

<rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="${barH / 2}" fill="${t.border}"/>
<rect x="${barX}" y="${barY}" width="${fillW}" height="${barH}" rx="${barH / 2}" fill="url(#rb-bar)"/>
<g clip-path="url(#fill)"><rect x="${barX - 60}" y="${barY}" width="60" height="${barH}" fill="url(#shine)" opacity=".7">
  <animate attributeName="x" values="${barX - 60};${tipX};${tipX}" keyTimes="0;.45;1" dur="2.6s" repeatCount="indefinite"/></rect></g>
${ruler}

<circle cx="${tipX}" cy="${barY + barH / 2}" r="23" fill="none" stroke="url(#rb-bar)" stroke-width="2" opacity=".45">
  <animate attributeName="r" values="22;31" dur="1.8s" repeatCount="indefinite"/>
  <animate attributeName="opacity" values=".55;0" dur="1.8s" repeatCount="indefinite"/>
</circle>
<circle cx="${tipX}" cy="${barY + barH / 2}" r="22" fill="${t.card}" stroke="url(#rb-bar)" stroke-width="2.5"/>
${iconUse(newest, rider.cls, tipX - 13, barY + barH / 2 - 13, 26, 0, t.fg)}

<g mask="url(#belt-mask)"><g class="belt">${belt}</g></g>
</svg>`
}

for (const [mode, t] of Object.entries(themes)) {
  writeFileSync(join(outDir, `hero-${mode}.svg`), hero(t))
  writeFileSync(join(outDir, `progress-${mode}.svg`), progress(t))
}

// ---------------------------------------------------------------------------------------------------------
// 3. Refresh the numbers in README.md (between <!-- progress:start --> and <!-- progress:end -->)

const readmePath = join(root, 'README.md')
const readme = readFileSync(readmePath, 'utf8')
const next = allNames.filter((n) => !done.includes(n)).slice(0, 5)
const block = `<!-- progress:start -->
<p align="center">
  <a href="TRACKING.md"><img src="https://img.shields.io/badge/animated-${done.length}%20%2F%20${total}-ff3b3b?style=flat-square" alt="${done.length} of ${total} icons animated"></a>
  <img src="https://img.shields.io/badge/lucide-${version}-f56565?style=flat-square" alt="Lucide ${version}">
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/runtime%20deps-0-3ddc84?style=flat-square" alt="Zero runtime dependencies">
</p>
<!-- progress:end -->`
const nextBlock = `<!-- next:start -->
**${fmt(done.length)}** of **${fmt(total)}** icons animated (${pct.toFixed(1)}%). Up next: ${next.map((n) => `\`${n}\``).join(', ')}.
<!-- next:end -->`
const updated = readme
  .replace(/<!-- progress:start -->[\s\S]*?<!-- progress:end -->/, block)
  .replace(/<!-- next:start -->[\s\S]*?<!-- next:end -->/, nextBlock)
if (updated !== readme) writeFileSync(readmePath, updated)

await browser.close()
console.log(`${done.length} / ${total} (${pct.toFixed(2)}%) -> ${outDir}`)
