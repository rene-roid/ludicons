// Builds the npm package `ludicons` into packages/ludicons/dist from the same icon files the gallery shows, then
// checks it: every icon is exported from the index, has its own entry with types, and renders on the server.
//
//   dist/index.js        ->  import { AlarmClockIcon } from 'ludicons'
//   dist/icons/<name>.js ->  import { AlarmClockIcon } from 'ludicons/icons/alarm-clock'
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const root = resolve(import.meta.dirname, '..')
const pkg = join(root, 'packages/ludicons')
const dist = join(pkg, 'dist')
const componentName = (name) => name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()) + 'Icon'

rmSync(dist, { recursive: true, force: true })
execFileSync(join(root, 'node_modules/.bin/tsc'), ['-p', pkg], { stdio: 'inherit' })

mkdirSync(join(dist, 'icons'))
for (const dir of ['animated', 'playful']) {
  for (const f of readdirSync(join(dist, dir))) {
    const source = join(dist, dir, f)
    const target = join(dist, 'icons', f)
    if (f.endsWith('.d.ts')) {
      // Early React 18 types lack React.JSX. Use the same base type as JSX.Element in both React 18 and 19.
      const declaration = readFileSync(source, 'utf8')
      writeFileSync(target, declaration.replace('import("react").JSX.Element', 'import("react").ReactElement<any, any>'))
    } else {
      renameSync(source, target)
    }
  }
  rmSync(join(dist, dir), { recursive: true })
}

const names = ['animated', 'playful'].flatMap((dir) =>
  readdirSync(join(root, 'src/icons', dir))
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => f.slice(0, -4))
    .sort(),
)
const index = names.map((n) => `export { ${componentName(n)} } from './icons/${n}.js'\n`).join('')
writeFileSync(join(dist, 'index.js'), index)
writeFileSync(
  join(dist, 'index.d.ts'),
  `import type { ComponentType, SVGProps } from 'react'

/** The props every icon takes. */
export interface LudiconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}
/** Any Ludicons icon, for props and lists that hold one. */
export type Ludicon = ComponentType<LudiconProps>

${index}`,
)
for (const f of ['LICENSE', 'LICENSE-lucide']) copyFileSync(join(root, f), join(pkg, f))

const icons = await import(pathToFileURL(join(dist, 'index.js')).href)
const problems = []
for (const name of names) {
  const Icon = icons[componentName(name)]
  if (!Icon) problems.push(`${name}: not exported`)
  else if (!renderToStaticMarkup(createElement(Icon, { size: 20, animate: true })).includes(`class="la-${name} la-on"`)) problems.push(`${name}: renders without its class`)
  if (!existsSync(join(dist, 'icons', `${name}.d.ts`))) problems.push(`${name}: no types`)
}
if (Object.keys(icons).length !== names.length) problems.push(`${Object.keys(icons).length} exports for ${names.length} icons`)
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`packages/ludicons/dist: ${names.length} icons, all exported, typed and rendering`)
