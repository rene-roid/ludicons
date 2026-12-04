import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BaseIcon } from './BaseIcon'
import { animatedIcons } from './icons/animated'
import { nodesOf } from './data'
import { useAnimationLoop } from './hooks'
import { highlight } from './highlight'
import { componentName, loadSource, svgMarkup } from './source'

type Tab = 'tsx' | 'jsx' | 'svg' | 'shadcn'
type Runner = 'npx' | 'pnpm' | 'bun' | 'yarn'

const TABS: [Tab, string][] = [
  ['tsx', 'TSX'],
  ['jsx', 'JSX'],
  ['svg', 'SVG'],
  ['shadcn', 'shadcn'],
]
const RUNNERS: Record<Runner, string> = {
  npx: 'npx shadcn@latest add',
  pnpm: 'pnpm dlx shadcn@latest add',
  bun: 'bunx --bun shadcn@latest add',
  yarn: 'yarn dlx shadcn@latest add',
}

const TAB_NOTE: Record<Tab, string> = {
  tsx: 'One self-contained file. Drop it into your project, no dependencies besides React.',
  jsx: 'The same component with the TypeScript types stripped.',
  svg: 'Paste it inline in any HTML page. It still animates on hover, no React needed.',
  shadcn: 'Adds the icon to components/ui with the shadcn CLI.',
}

export function CopyButton({
  getText,
  label = 'Copy',
  className = '',
  iconOnly = false,
}: {
  getText: () => string | Promise<string>
  label?: string
  className?: string
  iconOnly?: boolean
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      // Safari needs the clipboard write to start inside the click, so hand it a promise
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/plain': Promise.resolve(getText()).then((t) => new Blob([t], { type: 'text/plain' })) }),
      ])
      setState('copied')
    } catch {
      try {
        await navigator.clipboard.writeText(await getText())
        setState('copied')
      } catch {
        setState('failed')
      }
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 1600)
  }

  const text = state === 'copied' ? 'Copied' : state === 'failed' ? 'Failed' : label
  return (
    <button
      type="button"
      className={`btn ${className}`}
      data-state={state}
      onClick={(e) => {
        e.stopPropagation()
        copy()
      }}
      aria-label={iconOnly ? text : undefined}
      title={iconOnly ? label : undefined}
    >
      <BaseIcon nodes={nodesOf(state === 'copied' ? 'check' : 'copy')} size={15} aria-hidden="true" />
      {!iconOnly && <span>{text}</span>}
      {iconOnly && (
        <span className="sr-only" aria-live="polite">
          {state === 'copied' ? 'Copied' : ''}
        </span>
      )}
    </button>
  )
}

function download(filename: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

function Code({ code, lang }: { code: string | null; lang: string }) {
  return (
    <pre className="code" data-lang={lang} tabIndex={0}>
      <code>{code === null ? <span className="code__loading">Loading…</span> : highlight(code)}</code>
    </pre>
  )
}

function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: [T, ReactNode][]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="tabs tabs--small" role="tablist" aria-label={label}>
      {items.map(([key, text]) => (
        <button key={key} type="button" role="tab" aria-selected={value === key} onClick={() => onChange(key)}>
          {text}
        </button>
      ))}
    </div>
  )
}

const usageFor = (name: string, tab: Tab) => {
  const Comp = componentName(name)
  const from = tab === 'shadcn' ? `@/components/ui/${name}` : `./${name}`
  if (tab === 'svg')
    return `<!-- hover the svg to play it; add class="la-on" to play it from script -->
<button class="snooze">
  <svg class="la-${name}" …>…</svg>
  Snooze
</button>`
  return `import { ${Comp} } from '${from}'

// plays on hover
<${Comp} size={24} />

// or play it while a parent is hovered
<${Comp} animate={hovered} size={24} strokeWidth={1.5} />`
}

/** The icon's header, live preview and code. Shared by the mobile dialog and the desktop drawer. */
function IconDetails({ name, onClose }: { name: string; onClose: () => void }) {
  const staticSvg = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<Tab>(() => oneOf(localGet('ludicons:tab'), TABS.map(([t]) => t), 'tsx'))
  const [runner, setRunner] = useState<Runner>(() => oneOf(localGet('ludicons:runner'), Object.keys(RUNNERS) as Runner[], 'npx'))
  const [source, setSource] = useState<{ tsx?: string; jsx?: string; svg?: string }>({})
  const Animated = animatedIcons[name]
  const { ref: preview, animate } = useAnimationLoop<HTMLDivElement>(true)

  useEffect(() => {
    let live = true
    const svg = staticSvg.current?.querySelector('svg')
    setSource({ svg: svg ? svgMarkup(svg) : undefined })
    Promise.all([loadSource(name, 'tsx'), loadSource(name, 'jsx')]).then(([tsx, jsx]) => {
      if (live) setSource((s) => ({ ...s, tsx, jsx }))
    })
    return () => void (live = false)
  }, [name])

  const pickTab = (t: Tab) => {
    setTab(t)
    localSet('ludicons:tab', t)
  }
  const pickRunner = (r: Runner) => {
    setRunner(r)
    localSet('ludicons:runner', r)
  }

  const command = `${RUNNERS[runner]} "${location.origin}/r/${name}.json"`
  const code = tab === 'shadcn' ? command : (source[tab] ?? null)
  const file =
    tab === 'tsx' ? `${name}.tsx` : tab === 'jsx' ? `${name}.jsx` : tab === 'svg' ? `${name}.svg` : null

  return (
    <div className="panel__inner">
      <header className="panel__head">
        <div>
          <h2 id="panel-title" className="panel__title">
            {name}
          </h2>
          <code className="panel__comp">{`<${componentName(name)} />`}</code>
        </div>
        <a
          className="btn btn--ghost"
          href={`https://lucide.dev/icons/${name}`}
          target="_blank"
          rel="noreferrer"
          title="Open on lucide.dev"
        >
          lucide.dev ↗
        </a>
        <button type="button" className="btn btn--icon" onClick={onClose} aria-label="Close">
          <BaseIcon nodes={nodesOf('x')} size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="panel__body">
        <div className="panel__preview" ref={preview}>
          {Animated && <Animated size={96} strokeWidth={1.75} animate={animate} />}
          <div className="panel__sizes" aria-hidden="true">
            {[16, 24, 32].map((s) => Animated && <Animated key={s} size={s} animate={animate} />)}
          </div>
        </div>

        <div className="panel__code">
          <div className="panel__bar">
            <Segmented items={TABS} value={tab} onChange={pickTab} label="Format" />
            <div className="panel__actions">
              {file && code !== null && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => download(file, code, tab === 'svg' ? 'image/svg+xml' : 'text/plain')}
                  title={`Download ${file}`}
                >
                  <BaseIcon nodes={nodesOf('download')} size={15} aria-hidden="true" />
                  <span>Download</span>
                </button>
              )}
              <CopyButton className="btn--primary" getText={() => code ?? ''} key={tab} />
            </div>
          </div>

          <p className="panel__note">{TAB_NOTE[tab]}</p>

          {tab === 'shadcn' && (
            <Segmented
              items={Object.keys(RUNNERS).map((r) => [r as Runner, r])}
              value={runner}
              onChange={pickRunner}
              label="Package runner"
            />
          )}

          <Code code={code} lang={tab} />

          <h3 className="panel__sub">Usage</h3>
          <Code code={usageFor(name, tab)} lang={tab === 'svg' ? 'html' : 'tsx'} />
        </div>
      </div>

      <div ref={staticSvg} hidden>
        {Animated && <Animated />}
      </div>
    </div>
  )
}

/** Phones: a modal bottom sheet over the grid. */
export function IconDialog({ name, onClose }: { name: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current!
    if (!d.open) d.showModal()
    const close = () => onClose()
    d.addEventListener('close', close)
    return () => d.removeEventListener('close', close)
  }, [onClose])

  return (
    <dialog
      ref={dialog}
      className="panel"
      aria-labelledby="panel-title"
      onClick={(e) => e.target === e.currentTarget && dialog.current!.close()}
    >
      <IconDetails key={name} name={name} onClose={() => dialog.current!.close()} />
    </dialog>
  )
}

/**
 * Tablets and desktops: a sidebar docked on the right. The grid stays usable beside it, and picking
 * another icon swaps the contents without closing it. Escape closes it unless you're typing.
 */
export function IconDrawer({ name, onClose }: { name: string; onClose: () => void }) {
  const drawer = useRef<HTMLElement>(null)

  useEffect(() => {
    drawer.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select')) return
      onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <aside ref={drawer} className="panel panel--drawer" aria-labelledby="panel-title" tabIndex={-1}>
      <IconDetails key={name} name={name} onClose={onClose} />
    </aside>
  )
}

const oneOf = <T extends string>(v: string | null, options: T[], fallback: T) =>
  options.includes(v as T) ? (v as T) : fallback

function localGet(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function localSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode */
  }
}
