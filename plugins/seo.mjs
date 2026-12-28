// Makes the gallery findable. On build it takes the finished index.html and writes:
//
//   icons/<name>.html  ->  /icons/<name>, one indexable page per animated icon, with its own title, description,
//                          canonical URL, structured data and a static fallback of the icon (the app takes over on load)
//   404.html           ->  the app, marked noindex, for any path that doesn't exist
//   sitemap.xml        ->  the home page and every icon page
//   robots.txt         ->  allows everything and points at the sitemap
//
// In dev and build it also fills %SITE_URL% in index.html.
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

export const SITE_URL = 'https://ludicons.vercel.app'

const root = resolve(import.meta.dirname, '..')
const ICON_DIR = resolve(root, 'src/icons/animated')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** alarm-clock-check -> Alarm clock check */
export const humanName = (name) => (name.charAt(0).toUpperCase() + name.slice(1)).replace(/-/g, ' ')
/** Cuts text at a word boundary so a meta description isn't truncated mid-word by the search engine. */
const clip = (s, max) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,;:.]$/, '')}…`)

const iconNames = () =>
  readdirSync(ICON_DIR)
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => f.slice(0, -4))
    .sort()

/** The one-line story of each animation, from TRACKING.md (a later row for the same icon wins). */
function animationNotes() {
  const notes = new Map()
  for (const line of readFileSync(resolve(root, 'TRACKING.md'), 'utf8').split('\n')) {
    const m = line.match(/^\|\s*\d+\s*\|\s*`([a-z0-9-]+)`\s*\|[^|]*\|\s*([^|]+?)\s*\|/)
    if (m) notes.set(m[1], m[2])
  }
  return notes
}

function lucideData() {
  const data = JSON.parse(readFileSync(resolve(root, 'src/generated/icons.json'), 'utf8'))
  return { byName: new Map(data.icons.map((i) => [i.name, i])), categories: new Map(data.categories.map((c) => [c.slug, c.title])), total: data.icons.length }
}

/** Swaps the page-specific tags of the built index.html. Every pattern must match, or the build fails. */
function retag(html, { title, description, url, jsonLd, robots, body }) {
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
    [/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`],
    [/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, `$1${jsonLd}$2`],
    [/<div id="root">[\s\S]*?<\/div><!-- \/root -->/, `<div id="root">${body}</div><!-- /root -->`],
  ]
  if (robots) swaps.push([/(<meta name="robots" content=")[^"]*/, `$1${robots}`])
  for (const [re, to] of swaps) {
    if (!re.test(html)) throw new Error(`seo: index.html has nothing matching ${re}`)
    html = html.replace(re, to)
  }
  return html
}

const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

export function seo() {
  return {
    name: 'ludicons:seo',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (!index) throw new Error('seo: no index.html in the bundle')
        const html = String(index.source)
        const names = iconNames()
        const notes = animationNotes()
        const lucide = lucideData()
        const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })

        names.forEach((name, k) => {
          const icon = lucide.byName.get(name)
          if (!icon) throw new Error(`seo: ${name} is animated but not a Lucide icon`)
          const label = humanName(name)
          const url = `${SITE_URL}/icons/${name}`
          const note = notes.get(name)
          const story = note && `${note.charAt(0).toUpperCase()}${note.slice(1)}.`
          const title = `Animated ${label.toLowerCase()} icon for React · Ludicons`
          const description = clip(
            `Animated ${label.toLowerCase()} icon for React: free, copy-paste, zero dependencies. ${story ?? 'Copy it as TSX, JSX or SVG, or add it with the shadcn CLI.'}`,
            158,
          )
          const categories = icon.categories.map((c) => lucide.categories.get(c)).filter(Boolean)
          const svg = readFileSync(resolve(root, 'icons/svg', `${name}.svg`), 'utf8')
            .replace(/<!--[\s\S]*?-->\s*/g, '')
            .replace('<svg', `<svg role="img" aria-label="${esc(label)} icon"`)
            .replace(/\s*\n\s*/g, ' ')
            .trim()
          const prev = names[k - 1]
          const next = names[k + 1]
          const link = (n, rel) => `<a href="/icons/${n}" rel="${rel}">${esc(humanName(n))}</a>`

          const jsonLd = json({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'SoftwareSourceCode',
                '@id': `${url}#code`,
                name: `${label} animated icon`,
                description,
                url,
                codeSampleType: 'full solution',
                programmingLanguage: ['TypeScript', 'React'],
                keywords: [name, ...icon.tags, 'animated icon', 'lucide', 'react'].join(', '),
                isBasedOn: `https://lucide.dev/icons/${name}`,
                isPartOf: { '@id': `${SITE_URL}/#website` },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Ludicons', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: `${label} icon`, item: url },
                ],
              },
            ],
          })

          const body = `<article class="prerender">
<p class="prerender__brand"><a href="/">Ludicons</a></p>
<div class="prerender__icon">${svg}</div>
<h1>Animated ${esc(label.toLowerCase())} icon</h1>
${story ? `<p>${esc(story)}</p>` : ''}
<p>A hand-animated version of Lucide's <code>${name}</code> icon: one self-contained React component with its own CSS and no dependencies. Install it with <code>npm install ludicons</code>, copy it as TSX, JSX or SVG, or add it with <code>npx shadcn@latest add ${SITE_URL}/r/${name}.json</code>.</p>
${categories.length ? `<p>Categories: ${categories.map(esc).join(', ')}.</p>` : ''}
${icon.tags.length ? `<p>Tags: ${icon.tags.map(esc).join(', ')}.</p>` : ''}
<nav aria-label="More icons">${[prev && link(prev, 'prev'), `<a href="/">All animated icons</a>`, next && link(next, 'next')].filter(Boolean).join(' · ')}</nav>
</article>`

          emit(`icons/${name}.html`, retag(html, { title, description, url, jsonLd, body }))
        })

        // the app on any unknown path, kept out of search results
        emit(
          '404.html',
          html
            .replace(/(<meta name="robots" content=")[^"]*/, '$1noindex')
            .replace(/<link rel="canonical"[^>]*>\s*/, '')
            .replace(/<title>[^<]*<\/title>/, '<title>Not found · Ludicons</title>'),
        )

        const urls = [`${SITE_URL}/`, ...names.map((n) => `${SITE_URL}/icons/${n}`)]
        emit(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
            .map((u) => `  <url><loc>${u}</loc></url>`)
            .join('\n')}\n</urlset>\n`,
        )
        emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

        // the home page's own fallback lists every animated icon, so crawlers that don't run JS can reach them
        index.source = html.replace(
          '<!-- icon-links -->',
          `<nav aria-label="Animated icons"><h2>Animated icons</h2><ul>${names
            .map((n) => `<li><a href="/icons/${n}">${esc(humanName(n))}</a></li>`)
            .join('')}</ul></nav>`,
        )
      },
    },
  }
}
