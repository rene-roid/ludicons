// Prints animation progress: which Lucide icons have an animated version in src/icons/animated.
import { readdirSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { icons } = JSON.parse(readFileSync(join(root, 'src/generated/icons.json'), 'utf8'))
const all = new Set(icons.map((i) => i.name))
const done = readdirSync(join(root, 'src/icons/animated'))
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => f.replace(/\.tsx$/, ''))
  .sort()

const unknown = done.filter((n) => !all.has(n))
console.log(`Animated: ${done.length} / ${all.size} (${((done.length / all.size) * 100).toFixed(2)}%)`)
done.forEach((n) => console.log(`  ✓ ${n}`))
const next = icons.map((i) => i.name).filter((n) => !done.includes(n)).slice(0, 5)
console.log(`Next up: ${next.join(', ')}`)
if (unknown.length) {
  console.error(`Not Lucide icon names: ${unknown.join(', ')}`)
  process.exit(1)
}
