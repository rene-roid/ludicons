// Serves each animated icon's source to the gallery so people can copy it, and publishes a shadcn registry.
//
//   import('./icons/animated/x.tsx?jsx')  ->  the icon as plain JSX (types stripped), as a string
//   /r/<name>.json                        ->  a shadcn registry item: npx shadcn add <origin>/r/<name>.json
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { transformWithOxc } from 'vite'

const ICON_DIR = resolve(import.meta.dirname, '../src/icons/animated')
/** Second takes on some icons, `<name>-playful.tsx`. They get a registry item too. */
const PLAYFUL_DIR = resolve(import.meta.dirname, '../src/icons/playful')
const PREFIX = '\0icon-jsx:'

/** TSX -> JSX for the icon file shape (see the animate-lucide-icon skill), keeping its formatting. */
export async function toJsx(tsx, file) {
  const jsx = tsx
    .replace(/^import type \{[^}]*\} from 'react'\n/m, '')
    .replace(/^import \{([^}]*)\} from 'react'\n/m, (_, names) => {
      const kept = names.split(',').map((n) => n.trim()).filter((n) => n && !n.startsWith('type '))
      return kept.length ? `import { ${kept.join(', ')} } from 'react'\n` : ''
    })
    .replace(/^export interface \w+Props[^{]*\{[\s\S]*?\n\}\n\n?/m, '')
    .replace(/(\.\.\.\w+ \}): \w+Props\)/g, '$1)')
    .replace(/^\n+/, '')
  // fail the build rather than hand out code that doesn't parse or still has types in it
  await transformWithOxc(jsx, file.replace(/\.tsx$/, '.jsx'), { lang: 'jsx', jsx: 'preserve' })
  if (/\binterface\b|SVGProps|\w+Props\b/.test(jsx)) throw new Error(`icon-source: types left in the JSX of ${file}`)
  return jsx
}

const tsxNames = (dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => f.slice(0, -4))
const iconNames = () => tsxNames(ICON_DIR)
const registryNames = () => [...iconNames(), ...tsxNames(PLAYFUL_DIR)]

const registryItem = (name) => {
  const content = readFileSync(resolve(name.endsWith('-playful') ? PLAYFUL_DIR : ICON_DIR, `${name}.tsx`), 'utf8')
  return JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name,
      type: 'registry:ui',
      title: name,
      description: `Animated ${name} icon from Ludicons`,
      dependencies: [],
      files: [{ path: `ludicons/${name}.tsx`, type: 'registry:ui', content }],
    },
    null,
    2,
  )
}

/** The animated icons as modules, not their ?raw or ?jsx copies. */
export const ICON_FILE = /^(?!\0)[^?]*src[\\/]icons[\\/]animated[\\/]([^?\\/]*)\.tsx$/
const ICONS_PER_BLOCK = 24
let order

/** The chunk an icon's module goes in: 24 neighbours in the grid's A to Z order. */
export function iconBlock(id) {
  order ??= iconNames().sort((a, b) => a.localeCompare(b))
  const at = order.indexOf(id.match(ICON_FILE)?.[1] ?? '')
  return at < 0 ? null : `icons-${Math.floor(at / ICONS_PER_BLOCK)}`
}

export function iconSource() {
  return {
    name: 'ludicons:icon-source',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!source.endsWith('.tsx?jsx')) return null
      return PREFIX + resolve(importer ? resolve(importer, '..') : ICON_DIR, source.slice(0, -4))
    },
    async load(id) {
      if (!id.startsWith(PREFIX)) return null
      const file = id.slice(PREFIX.length)
      this.addWatchFile(file)
      const jsx = await toJsx(readFileSync(file, 'utf8'), file)
      return `export default ${JSON.stringify(jsx)}`
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const m = req.url?.match(/^\/r\/([a-z0-9-]+)\.json$/)
        if (!m || !registryNames().includes(m[1])) return next()
        res.setHeader('Content-Type', 'application/json')
        res.end(registryItem(m[1]))
      })
    },
    generateBundle() {
      for (const name of registryNames()) {
        this.emitFile({ type: 'asset', fileName: `r/${name}.json`, source: registryItem(name) })
      }
    },
  }
}
