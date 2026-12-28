import { startTransition, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { BaseIcon } from './BaseIcon'
import { animatedIcons } from './icons/animated'
import { playfulIcons } from './icons/playful'
import { nodesOf } from './data'
import { useHover, useIconPlay } from './hooks'
import { highlight } from './highlight'
import { componentName, loadSource, scaleDurations, svgMarkup } from './source'

type Tab = 'npm' | 'tsx' | 'jsx' | 'svg' | 'shadcn'
type Runner = 'npx' | 'pnpm' | 'bun' | 'yarn'

const TABS: [Tab, string][] = [
  ['npm', 'npm'],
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

const INSTALLERS: Record<Runner, string> = {
  npx: 'npm install ludicons',
  pnpm: 'pnpm add ludicons',
  bun: 'bun add ludicons',
  yarn: 'yarn add ludicons',
}

/** The swatches: the site's rainbow. `null` keeps currentColor, so the icon follows the text around it. */
const PALETTE = ['#ff3b3b', '#ff9f1c', '#3ddc84', '#2ec4f1', '#6c5ce7', '#e056fd']
const DURATION = { min: 0.5, max: 2, step: 0.05 }

/** The `npx shadcn add …` line for an icon, with the package runner picked last in the code panel. */
export const shadcnCommand = (name: string) =>
  `${RUNNERS[oneOf(localGet('ludicons:runner'), Object.keys(RUNNERS) as Runner[], 'npx')]} "${location.origin}/r/${name}.json"`

const TAB_NOTE: Record<Tab, string> = {
  npm: 'One package with every icon. Your bundler keeps only the ones you import.',
  tsx: '',
  jsx: 'The same component with the TypeScript types stripped.',
  svg: 'Paste it inline in any HTML page. It still animates on hover, no React needed.',
  shadcn: 'Adds the icon to components/ui with the shadcn CLI.',
}

export function CopyButton({
  getText,
  label = 'Copy',
  className = '',
  iconOnly = false,
  icon = 'copy',
}: {
  getText: () => string | Promise<string>
  label?: string
  className?: string
  iconOnly?: boolean
  icon?: string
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
      <BaseIcon nodes={nodesOf(state === 'copied' ? 'check' : icon)} size={15} aria-hidden="true" />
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

const usageFor = (name: string, tab: Tab, color: string | null) => {
  const Comp = componentName(name)
  const from = tab === 'npm' ? 'ludicons' : tab === 'shadcn' ? `@/components/ui/${name}` : `./${name}`
  if (tab === 'svg')
    return `<!-- hover the svg to play it; add class="la-on" to play it from script -->
<button class="snooze">
  <svg class="la-${name}"${color ? ` color="${color}"` : ''} …>…</svg>
  Snooze
</button>`
  const colorProp = color ? ` color="${color}"` : ''
  return `import { ${Comp} } from '${from}'

// plays on hover
<${Comp} size={24}${colorProp} />

// or play it while a parent is hovered
<${Comp} animate={hovered} size={24} strokeWidth={1.5}${colorProp} />`
}

/** Color and duration for the preview and the code, kept across icons and visits. */
function useCustomize() {
  const [color, setColorState] = useState<string | null>(() => {
    const c = localGet('ludicons:color')
    return c && /^#[0-9a-f]{6}$/i.test(c) ? c : null
  })
  const [duration, setDurationState] = useState(() => {
    const d = Number(localGet('ludicons:duration'))
    return d >= DURATION.min && d <= DURATION.max ? d : 1
  })
  const setColor = (c: string | null) => {
    setColorState(c)
    localSet('ludicons:color', c ?? '')
  }
  const setDuration = (d: number) => {
    setDurationState(d)
    localSet('ludicons:duration', String(d))
  }
  return { color, setColor, duration, setDuration }
}

function Customize({
  color,
  setColor,
  duration,
  setDuration,
}: ReturnType<typeof useCustomize>) {
  const custom = color !== null && !PALETTE.includes(color)
  const changed = color !== null || duration !== 1
  return (
    <div className="custom">
      <div className="custom__row">
        <span className="custom__label" id="custom-color">
          Color
        </span>
        <div className="swatches" role="radiogroup" aria-labelledby="custom-color">
          <button
            type="button"
            role="radio"
            aria-checked={color === null}
            className="swatch swatch--auto"
            onClick={() => setColor(null)}
            title="Text color (currentColor)"
            aria-label="Text color"
          />
          {PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              className="swatch"
              style={{ '--swatch': c } as CSSProperties}
              onClick={() => setColor(c)}
              title={c}
              aria-label={c}
            />
          ))}
          <label
            className="swatch swatch--custom"
            title="Pick any color"
            data-checked={custom || undefined}
            style={custom ? ({ '--swatch': color } as CSSProperties) : undefined}
          >
            <input
              type="color"
              value={color ?? '#6d4aff'}
              onChange={(e) => setColor(e.target.value)}
              aria-label="Custom color"
            />
            {!custom && <BaseIcon nodes={nodesOf('plus')} size={12} strokeWidth={2.5} aria-hidden="true" />}
          </label>
        </div>
      </div>

      <div className="custom__row">
        <label className="custom__label" htmlFor="custom-duration">
          Duration
        </label>
        <input
          id="custom-duration"
          className="custom__range"
          type="range"
          min={DURATION.min}
          max={DURATION.max}
          step={DURATION.step}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          style={{ '--fill': `${((duration - DURATION.min) / (DURATION.max - DURATION.min)) * 100}%` } as CSSProperties}
        />
        <output className="custom__value" htmlFor="custom-duration">
          {duration.toFixed(2)}×
        </output>
      </div>

      <button
        type="button"
        className="btn btn--ghost custom__reset"
        onClick={() => {
          setColor(null)
          setDuration(1)
        }}
        disabled={!changed}
      >
        <BaseIcon nodes={nodesOf('rotate-ccw')} size={14} aria-hidden="true" />
        Reset
      </button>
    </div>
  )
}

type Style = 'default' | 'playful'

/** One icon's panel, on the version picked: some icons also come with a jokier second take. */
function IconDetails({ name, onClose }: { name: string; onClose: () => void }) {
  const [style, setStyleNow] = useState<Style>('default')
  // a transition keeps the version on screen until the other one has loaded
  const setStyle = (s: Style) => startTransition(() => setStyleNow(s))
  const styles = playfulIcons[name] ? { style, setStyle } : null
  const playful = styles && style === 'playful'
  return <IconVersion key={style} lucideName={name} name={playful ? `${name}-playful` : name} styles={styles} onClose={onClose} />
}

/** The icon's header, live preview and code. Shared by the mobile dialog and the desktop drawer. */
function IconVersion({
  lucideName,
  name,
  styles,
  onClose,
}: {
  lucideName: string
  /** The version's own name, used for its files, component and registry item. */
  name: string
  styles: { style: Style; setStyle: (s: Style) => void } | null
  onClose: () => void
}) {
  const staticSvg = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<Tab>(() => oneOf(localGet('ludicons:tab'), TABS.map(([t]) => t), 'tsx'))
  const [runner, setRunner] = useState<Runner>(() => oneOf(localGet('ludicons:runner'), Object.keys(RUNNERS) as Runner[], 'npx'))
  const [source, setSource] = useState<{ tsx?: string; jsx?: string; svg?: string }>({})
  const Animated = name === lucideName ? animatedIcons[name] : playfulIcons[lucideName]
  const customize = useCustomize()
  const { color, duration } = customize
  // once per hover, the way it will on a page
  const { hover, handlers } = useHover()
  const { ref: preview, animate, replay } = useIconPlay<HTMLDivElement>(hover, { rate: 1 / duration })
  // plays when the panel opens, and again to show a new duration once the slider rests
  const opened = useRef(false)
  useEffect(() => {
    const t = setTimeout(replay, opened.current ? 200 : 0)
    opened.current = true
    return () => clearTimeout(t)
  }, [duration, replay])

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
  const svg = source.svg && (color ? source.svg.replace(/^<svg/, `<svg color="${color}"`) : source.svg)
  const raw = tab === 'npm' ? INSTALLERS[runner] : tab === 'shadcn' ? command : tab === 'svg' ? svg : source[tab]
  const code = raw === undefined ? null : tab === 'npm' || tab === 'shadcn' ? raw : scaleDurations(raw, duration)
  const file =
    tab === 'tsx' ? `${name}.tsx` : tab === 'jsx' ? `${name}.jsx` : tab === 'svg' ? `${name}.svg` : null

  return (
    <div className="panel__inner">
      <header className="panel__head">
        <div>
          <h2 id="panel-title" className="panel__title">
            {lucideName}
          </h2>
          <code className="panel__comp">{`<${componentName(name)} />`}</code>
        </div>
        <a
          className="btn btn--ghost"
          href={`https://lucide.dev/icons/${lucideName}`}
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
        <div className="panel__stage">
          <div
            className="panel__preview"
            ref={preview}
            style={color ? { color } : undefined}
            {...handlers}
          >
            {styles && (
              <div className="panel__styles">
                <Segmented
                  items={[
                    ['default', 'Default'],
                    ['playful', 'Playful'],
                  ]}
                  value={styles.style}
                  onChange={styles.setStyle}
                  label="Version"
                />
              </div>
            )}
            <button type="button" className="btn btn--icon btn--ghost panel__replay" onClick={replay} aria-label="Replay the animation" title="Replay">
              <BaseIcon nodes={nodesOf('rotate-ccw')} size={15} aria-hidden="true" />
            </button>
            {Animated && <Animated size={96} strokeWidth={1.75} animate={animate} />}
            <div className="panel__sizes" aria-hidden="true">
              {[16, 24, 32].map((s) => Animated && <Animated key={s} size={s} animate={animate} />)}
            </div>
          </div>
          <Customize {...customize} />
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

          {(TAB_NOTE[tab] || duration !== 1) && (
            <p className="panel__note">
              {[
                TAB_NOTE[tab],
                duration !== 1 &&
                  (tab === 'npm' || tab === 'shadcn'
                    ? 'It installs the original timing; copy the TSX for the one you picked.'
                    : `Timing stretched ${duration.toFixed(2)}×.`),
              ]
                .filter(Boolean)
                .join(' ')}
            </p>
          )}

          {(tab === 'npm' || tab === 'shadcn') && (
            <Segmented
              items={(Object.keys(RUNNERS) as Runner[]).map((r) => [r, tab === 'npm' && r === 'npx' ? 'npm' : r])}
              value={runner}
              onChange={pickRunner}
              label="Package manager"
            />
          )}

          <Code code={code} lang={tab} />

          <h3 className="panel__sub">Usage</h3>
          <Code code={usageFor(name, tab, color)} lang={tab === 'svg' ? 'html' : 'tsx'} />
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
      <Suspense fallback={null}>
        <IconDetails key={name} name={name} onClose={() => dialog.current!.close()} />
      </Suspense>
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
      <Suspense fallback={null}>
        <IconDetails key={name} name={name} onClose={onClose} />
      </Suspense>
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
