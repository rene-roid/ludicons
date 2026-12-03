// Vendors every canonical Lucide icon into this repo.
//  - icons/svg/<name>.svg       raw, standalone SVG files
//  - src/generated/icons.json   [{ name, tags, nodes }] used by the website
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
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

const data = names.map((name) => ({ name, tags: tags[name] ?? [], nodes: nodes[name] }))
writeFileSync(join(root, 'src', 'generated', 'icons.json'), JSON.stringify({ version, icons: data }))
console.log(`Synced ${names.length} icons from lucide-static@${version}`)
