// Static lint for the CSS inside src/icons/animated/*.tsx and src/icons/playful/*.tsx: catches the code-level mistakes that the
// fidelity check (bun run check) and the pixel audits (bun run audit, audit-ends) don't.
//
//   bun run lint-anim                  # all animated icons
//   bun run lint-anim archive,airplay  # just these
//
// Errors exit 1; warnings are printed but don't fail.
import { readdirSync, readFileSync } from 'node:fs'
import { basename, join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const files = ['animated', 'playful'].flatMap((d) => {
  const dir = join(root, 'src/icons', d)
  return readdirSync(dir).filter((f) => f.endsWith('.tsx')).sort().map((f) => join(dir, f))
})
const only = process.argv[2]?.split(',')

// split "a { b } c { d { e } }" into top-level [selector, body] pairs, honouring nested braces
function blocks(css) {
  const out = []
  let i = 0
  while (i < css.length) {
    const open = css.indexOf('{', i)
    if (open < 0) break
    let depth = 1
    let j = open + 1
    while (j < css.length && depth) {
      if (css[j] === '{') depth++
      else if (css[j] === '}') depth--
      j++
    }
    out.push([css.slice(i, open).trim(), css.slice(open + 1, j - 1)])
    i = j
  }
  return out
}

let errors = 0
let warnings = 0
for (const path of files) {
  const file = basename(path)
  const name = file.replace(/\.tsx$/, '')
  if (only && !only.includes(name)) continue
  const src = readFileSync(path, 'utf8')
  const P = `la-${name}`
  const css = (src.match(/const css = `([\s\S]*?)`/)?.[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '')
  const jsx = src.slice(src.indexOf('return ('))
  const errs = []
  const warns = []

  const top = blocks(css)
  const keyframes = new Map(top.filter(([s]) => s.startsWith('@keyframes')).map(([s, b]) => [s.split(/\s+/)[1], b]))
  const rules = top.filter(([s]) => !s.startsWith('@'))
  const reduced = top.find(([s]) => s.includes('prefers-reduced-motion'))?.[1] ?? ''

  // parts used in JSX (className="la-x__part" or className={`...`}) — normalise the template prefix
  const jsxClasses = new Set([...jsx.matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))
  const jsxParts = new Set([...jsxClasses].filter((c) => c.startsWith(`${P}__`)))
  const isFx = (part) => part.includes('__fx-')

  // animated parts: hover/la-on rules with an animation
  const animated = new Map() // part -> [keyframe names]
  for (const [sel, body] of rules) {
    const anim = body.match(/animation:\s*([^;]+)/)?.[1]
    if (!anim || !/:hover|\.la-on/.test(sel)) continue
    const names = anim.split(',').map((a) => a.trim().split(/\s+/).find((t) => t.startsWith(`${P}-`))).filter(Boolean)
    if (!sel.includes(`.${P}:hover`) || !sel.includes(`.${P}.la-on`)) errs.push(`"${sel.slice(0, 60)}": must be selected by both :hover and .la-on`)
    const parts = new Set([...sel.matchAll(/\.([\w-]+)/g)].map((m) => m[1]).filter((c) => c !== P && c !== 'la-on'))
    for (const part of parts) animated.set(part, [...(animated.get(part) ?? []), ...names])
    for (const n of names) if (!keyframes.has(n)) errs.push(`animation uses undefined keyframes ${n}`)
  }

  // Safari parses the CSS `d` property and ignores it, so a path morph never happens there
  for (const [k, body] of keyframes) if (/[{;]\s*d\s*:/.test(body)) errs.push(`keyframes ${k} animate "d", which Safari ignores: use transforms, dash offsets, clips or masks`)

  const used = new Set([...css.matchAll(new RegExp(`${P}-[\\w-]+`, 'g'))].map((m) => m[0]).filter((k) => !css.includes(`@keyframes ${k} {`) || css.split(k).length > 2))
  for (const k of keyframes.keys()) if (!used.has(k)) warns.push(`keyframes ${k} are never used`)

  for (const part of animated.keys()) {
    if (!jsxClasses.has(part)) errs.push(`${part}: animated in CSS but no element has this class`)
    if (!reduced.includes(`.${part}`)) errs.push(`${part}: missing from the prefers-reduced-motion rule`)
  }

  // __fx- props must be hidden at rest by a non-hover rule
  for (const part of jsxParts) {
    if (!part.includes('__fx-')) continue
    // hidden itself, or inside a hidden __fx- group (la-x__fx-hammer-head inside la-x__fx-hammer)
    const hidden = rules.some(([s, b]) => !/:hover|\.la-on/.test(s) && /opacity:\s*0\b|scale\(0\)/.test(b) &&
      [...s.matchAll(/\.([\w-]+)/g)].some(([, c]) => c === part || (c.includes('__fx-') && part.startsWith(c + '-'))))
    if (!hidden) errs.push(`${part}: __fx- prop is not hidden at rest (needs opacity: 0 or scale(0) outside :hover)`)
  }

  // transforms need an explicit origin, otherwise they pivot around the svg's 0,0
  for (const [part, names] of animated) {
    const transforms = names.some((n) => /rotate|scale|skew/.test(keyframes.get(n) ?? ''))
    if (!transforms) continue
    const inline = new RegExp(`className="[^"]*\\b${part}\\b[^"]*"[^>]*transformOrigin`).test(jsx)
    const hasOrigin = inline || rules.some(([s, b]) => s.includes(`.${part}`) && /transform-origin/.test(b))
    if (!hasOrigin) errs.push(`${part}: rotates/scales without a transform-origin (pivots around the svg corner)`)
  }

  // dashes: only inside keyframes, and never exactly 1 (clipped end cap / stray cap dot)
  for (const [s, b] of rules) if (/stroke-dasharray/.test(b)) errs.push(`stroke-dasharray outside @keyframes (${s.slice(0, 40)}…): the stroke would be dashed at rest`)
  for (const [n, b] of keyframes) {
    const drivers = [...animated].filter(([, ns]) => ns.includes(n)).map(([p]) => p)
    if (/stroke-dasharray:\s*1\s+(1|2)\s*;/.test(b) || /stroke-dashoffset:\s*-?1\s*;/.test(b)) {
      // on a visible part this clips the end cap / leaves a cap dot; on a prop that fades it's only hygiene
      const list = drivers.every(isFx) ? warns : errs
      list.push(`${n}: uses a dash of exactly 1; use 1.05 (and 1.1 for a stroke held hidden)`)
    }
    // last keyframe must be the rest state (only for keyframes that drive a real, non-fx part)
    if (!drivers.length || drivers.every(isFx)) continue
    // parts hidden at rest by scale(0) (apple's bite masks) may end anywhere as long as they stay scale(0)
    const restHidden = drivers.every((d) => rules.some(([s, rb]) => !/:hover|\.la-on/.test(s) && s.includes(`.${d}`) && /transform:[^;]*scale\(0\)/.test(rb)))
    const frames = blocks(b)
    const last = frames.find(([s]) => /(^|,)\s*(100%|to)\s*(,|$)/.test(s))
    if (!last) continue
    const body = last[1]
    const t = body.match(/transform:\s*([^;]+)/)?.[1]?.trim()
    const identity = (v) => v === 'none' || v.split(/\)\s*/).filter(Boolean).every((f) => {
      const [fn, args = ''] = f.split('(')
      const nums = args.split(/[,\s]+/).filter(Boolean).map(parseFloat)
      return /^scale/.test(fn) ? nums.every((x) => x === 1) : nums.every((x) => x === 0)
    })
    if (t && !identity(t) && !(restHidden && /scale\(0\)/.test(t))) errs.push(`${n}: ends on transform: ${t}, so the part doesn't land on the static icon`)
    const o = body.match(/opacity:\s*([\d.]+)/)?.[1]
    if (o && Number(o) !== 1) errs.push(`${n}: ends at opacity ${o} on a real part`)
    const off = body.match(/stroke-dashoffset:\s*(-?[\d.]+)/)?.[1]
    const dash = (body.match(/stroke-dasharray:\s*([^;]+)/)?.[1] ?? '').split(/[,\s]+/).map(parseFloat).filter((x) => !isNaN(x))
    const period = dash.length ? dash.reduce((a, x) => a + x, 0) * (dash.length % 2 ? 2 : 1) : 0
    if (off && Number(off) !== 0 && !(period && Math.abs(Number(off) % period) < 1e-6))
      errs.push(`${n}: ends with dashoffset ${off} on a real part (the stroke would be cut)`)
    if (dash.length && dash[0] < 1.05 && dash[0] !== 0) errs.push(`${n}: ends on a dash of ${dash[0]} < 1.05, the end cap is clipped on the last frame`)
  }
  if (/overflow:\s*visible/.test(css)) warns.push('overflow: visible (make sure breaking out of the frame is the story)')

  if (errs.length) errors++
  if (warns.length) warnings++
  if (errs.length || warns.length) {
    console.log(`${errs.length ? '✗' : '~'} ${name}`)
    for (const e of errs) console.log(`    error: ${e}`)
    for (const w of warns) console.log(`    warn:  ${w}`)
  } else console.log(`✓ ${name}`)
}
console.log(`\n${errors} icon(s) with errors, ${warnings} with warnings`)
if (errors) process.exit(1)
