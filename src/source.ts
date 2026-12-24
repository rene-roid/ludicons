// Each animated icon's source, loaded only when someone opens its code panel.
type Loader = () => Promise<string>

const byName = (mods: Record<string, Loader>) =>
  Object.fromEntries(Object.entries(mods).map(([path, load]) => [path.replace(/^.*\/|\.tsx$/g, ''), load]))

// `menu` is the default, `menu-playful` its playful variant
const tsx = byName(import.meta.glob<string>('./icons/{animated,playful}/*.tsx', { query: '?raw', import: 'default' }))
const jsx = byName(import.meta.glob<string>('./icons/{animated,playful}/*.tsx', { query: '?jsx', import: 'default' }))

export const loadSource = (name: string, lang: 'tsx' | 'jsx') => (lang === 'tsx' ? tsx : jsx)[name]()

/** `alarm-clock` -> `AlarmClockIcon`, the name every icon file exports. */
export const componentName = (name: string) => name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + 'Icon'

/** The icon as plain HTML: an inline <svg> with its <style>, which still animates on hover without React. */
export function svgMarkup(svg: SVGSVGElement) {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const attrs = (el: Element) =>
    [...el.attributes]
      .filter((a) => !(el === svg && a.name === 'class' && a.value === ''))
      .map((a) => ` ${a.name}="${esc(a.value).replace(/"/g, '&quot;')}"`)
      .join('')
  const print = (el: Element, pad: string): string => {
    const tag = el.tagName
    if (tag === 'style') {
      const css = (el.textContent ?? '').trim().split('\n').map((l) => `${pad}  ${esc(l)}`).join('\n')
      return `${pad}<style>\n${css}\n${pad}</style>`
    }
    const kids = [...el.children]
    if (!kids.length) return `${pad}<${tag}${attrs(el)} />`
    return `${pad}<${tag}${attrs(el)}>\n${kids.map((k) => print(k, pad + '  ')).join('\n')}\n${pad}</${tag}>`
  }
  return print(svg, '')
}

const formatSeconds = (n: number) => String(Math.round(n * 1000) / 1000).replace(/^0\./, '.')

/** Stretches every animation duration and delay in an icon's CSS by `factor` (2 = twice as long). */
export const scaleDurations = (code: string, factor: number) =>
  factor === 1
    ? code
    : code.replace(/(animation(?:-duration|-delay)?\s*:)([^;}\n]*)/g, (_, prop: string, value: string) =>
        prop + value.replace(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/g, (_, n: string, unit: string) => formatSeconds(Number(n) * factor) + unit),
      )
