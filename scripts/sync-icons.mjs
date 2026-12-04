// Vendors every canonical Lucide icon into this repo.
//  - icons/svg/<name>.svg       raw, standalone SVG files
//  - src/generated/icons.json   { version, categories, icons: [{ name, tags, categories, nodes }] } used by the website
// lucide-static has no categories, so those come from the lucide repo at the same version tag.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkgDir = join(root, 'node_modules', 'lucide-static')
const nodes = JSON.parse(readFileSync(join(pkgDir, 'icon-nodes.json'), 'utf8'))
const tags = JSON.parse(readFileSync(join(pkgDir, 'tags.json'), 'utf8'))
const version = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')).version

const names = Object.keys(nodes).sort()
const svgDir = join(root, 'icons', 'svg')
rmSync(svgDir, { recursive: true, force: true })
mkdirSync(svgDir, { recursive: true })

const attrs = (a) => Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')

for (const name of names) {
  const body = nodes[name].map(([tag, a]) => `  <${tag} ${attrs(a)} />`).join('\n')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n${body}\n</svg>\n`
  writeFileSync(join(svgDir, `${name}.svg`), svg)
}

// the release tarball, unpacked to a temp dir: only icons/*.json (per-icon categories) and categories/*.json (titles)
const tmp = mkdtempSync(join(tmpdir(), 'lucide-'))
const res = await fetch(`https://codeload.github.com/lucide-icons/lucide/tar.gz/refs/tags/${version}`)
if (!res.ok) throw new Error(`Could not download lucide@${version} for its categories: HTTP ${res.status}`)
const tar = spawnSync('tar', ['-xz', '-C', tmp, '--wildcards', '*/icons/*.json', '*/categories/*.json'], {
  input: Buffer.from(await res.arrayBuffer()),
})
if (tar.status !== 0) throw new Error(`tar failed: ${tar.stderr}`)
const repo = join(tmp, readdirSync(tmp)[0])
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'))
// an entry like "$extends:alarm-clock" stands for that icon's categories
const iconCategories = (name, seen = new Set()) => {
  if (seen.has(name)) return []
  seen.add(name)
  let own
  try {
    own = readJson(join(repo, 'icons', `${name}.json`)).categories ?? []
  } catch {
    return []
  }
  const all = own.flatMap((c) => (c.startsWith('$extends:') ? iconCategories(c.slice(9), seen) : c.startsWith('$') ? [] : [c]))
  return [...new Set(all)].sort()
}

const data = names.map((name) => ({ name, tags: tags[name] ?? [], categories: iconCategories(name), nodes: nodes[name] }))
const used = new Set(data.flatMap((i) => i.categories))
const categories = readdirSync(join(repo, 'categories'))
  .filter((f) => f.endsWith('.json') && used.has(f.slice(0, -5)))
  .map((f) => {
    const { title, icon } = readJson(join(repo, 'categories', f))
    return { slug: f.slice(0, -5), title, icon }
  })
rmSync(tmp, { recursive: true, force: true })

writeFileSync(join(root, 'src', 'generated', 'icons.json'), JSON.stringify({ version, categories, icons: data }))
console.log(`Synced ${names.length} icons in ${categories.length} categories from lucide-static@${version}`)
