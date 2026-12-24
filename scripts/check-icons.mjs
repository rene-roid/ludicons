// Quality gate for src/icons/animated/*.tsx and their playful variants, src/icons/playful/*-playful.tsx. Exit code 1 on any failure.
//  1. Fidelity: the file's shapes are exactly the Lucide icon's shapes (same tags + attributes,
//     order-independent), so the icon at rest is pixel-identical to the original.
//  2. Conventions: kebab-case lucide name, la-<name> root class, la-on support, reduced-motion,
//     named + default export, no imports besides React types.
//  3. The gallery's JSX tab: the types strip cleanly, or `bun run build` (and the deploy) fails.
import { readdirSync, readFileSync } from 'node:fs'
import { basename, join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { toJsx } from '../plugins/icon-source.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const files = ['animated', 'playful'].flatMap((d) => {
  const dir = join(root, 'src/icons', d)
  return readdirSync(dir).filter((f) => f.endsWith('.tsx')).sort().map((f) => join(dir, f))
})
const { icons } = JSON.parse(readFileSync(join(root, 'src/generated/icons.json'), 'utf8'))
const byName = Object.fromEntries(icons.map((i) => [i.name, i]))
const only = process.argv[2]?.split(',')
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()) + 'Icon'
const IGNORED_ATTRS = new Set(['className', 'pathLength', 'mask'])

let failures = 0
for (const path of files) {
  const file = basename(path)
  const name = file.replace(/\.tsx$/, '')
  if (only && !only.includes(name)) continue
  const src = readFileSync(path, 'utf8')
  // helper shapes inside <defs> (masks, clip paths) never render directly, so they're not compared
  const visible = src.replace(/<defs>[\s\S]*?<\/defs>/g, '')
  const problems = []
  const icon = byName[path.includes('/playful/') ? name.replace(/-playful$/, '') : name]
  if (!icon) problems.push('not a canonical Lucide icon name')
  else {
    const shapes = [...visible.matchAll(/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*?)\/>/g)]
      // effect shapes (className *__fx-*) only exist mid-animation; they must be hidden at rest
      .filter(([, , a]) => !/className="[^"]*__fx-/.test(a))
      .map(([, tag, a]) => tag + JSON.stringify([...a.matchAll(/(\w[\w-]*)="([^"]*)"/g)].filter(([, k]) => !IGNORED_ATTRS.has(k)).map(([, k, v]) => [k, v]).sort()))
      .sort()
    const camel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    const orig = icon.nodes.map(([tag, a]) => tag + JSON.stringify(Object.entries(a).map(([k, v]) => [camel(k), v]).sort())).sort()
    if (JSON.stringify(shapes) !== JSON.stringify(orig)) {
      const missing = orig.filter((s) => !shapes.includes(s))
      const extra = shapes.filter((s) => !orig.includes(s))
      problems.push(`shapes differ from Lucide\n      missing: ${missing.join('\n               ') || '-'}\n      extra:   ${extra.join('\n               ') || '-'}`)
    }
  }
  const P = `la-${name}`
  if (!src.includes(`className={\`${P}\${animate ? ' la-on' : ''}`)) problems.push(`root svg must use class "${P}" + la-on toggle`)
  if (!src.includes('prefers-reduced-motion')) problems.push('missing prefers-reduced-motion rule')
  if (!src.includes(`.${P}:hover`) || !src.includes(`.${P}.la-on`)) problems.push('animations must trigger on both :hover and .la-on')
  if (!new RegExp(`export function ${pascal(name)}\\b`).test(src)) problems.push(`missing named export ${pascal(name)}`)
  if (!src.includes(`export default ${pascal(name)}`)) problems.push('missing default export')
  const imports = [...src.matchAll(/^import .* from '([^']+)'/gm)].map((m) => m[1]).filter((m) => m !== 'react')
  if (imports.length) problems.push(`must be self-contained, found imports: ${imports.join(', ')}`)
  const keyframes = [...src.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]).filter((k) => !k.startsWith(`${P}-`))
  if (keyframes.length) problems.push(`keyframes must be prefixed "${P}-": ${keyframes.join(', ')}`)

  await toJsx(src, file).catch(() => problems.push('leaves types in its JSX: only the import, the Props interface and the function signature may have any'))

  if (problems.length) failures++
  console.log(problems.length ? `✗ ${name}\n    ${problems.join('\n    ')}` : `✓ ${name}`)
}
if (failures) {
  console.error(`\n${failures} icon(s) failed`)
  process.exit(1)
}
