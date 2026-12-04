import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BaseIcon, type IconNode } from './BaseIcon'
import { animatedIcons } from './icons/animated'
import { icons, nodesOf, version } from './data'
import { useAnimationLoop, useHover, useMediaQuery } from './hooks'
import { CopyButton, IconDialog, IconDrawer } from './IconPanel'
import { loadSource } from './source'
import { VirtualGrid } from './VirtualGrid'

type Filter = 'all' | 'animated' | 'todo'

const MOBILE_QUERY = '(max-width: 900px), (hover: none)'
// wide enough to keep the grid beside a docked drawer; narrower screens get a bottom sheet
const DOCKED_QUERY = '(min-width: 721px)'
const animatedCount = icons.filter((i) => animatedIcons[i.name]).length

/** The dot of the i hops once on load, then once per hover. A hover mid-hop doesn't restart it. */
function Wordmark() {
  const [hopping, setHopping] = useState(true)
  return (
    <a
      className={`title${hopping ? ' title--hop' : ''}`}
      href="#top"
      aria-label="Ludicons — back to top"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      onMouseEnter={() => setHopping(true)}
      onAnimationEnd={(e) => e.animationName === 'tittle' && setHopping(false)}
    >
      <span aria-hidden="true">
        lud<span className="title__i">ı<span className="title__dot" /></span><span className="title__accent">cons</span>
      </span>
    </a>
  )
}

const IconCard = memo(function IconCard({
  name,
  nodes,
  autoplay,
  selected,
  onOpen,
}: {
  name: string
  nodes: IconNode
  autoplay: boolean
  selected: boolean
  onOpen: (name: string) => void
}) {
  const { hover, handlers } = useHover()
  const Animated = animatedIcons[name]
  const { ref, animate } = useAnimationLoop<HTMLDivElement>(Boolean(Animated) && (hover || autoplay))

  if (!Animated)
    return (
      <div className="card">
        <div className="card__inner">
          <BaseIcon nodes={nodes} size={32} />
          <span className="card__name">{name}</span>
        </div>
      </div>
    )

  return (
    <div ref={ref} className={`card card--animated${selected ? ' card--selected' : ''}`} data-icon={name} {...handlers}>
      <button
        type="button"
        className="card__inner"
        onClick={() => onOpen(name)}
        aria-label={`${name}: view code`}
        aria-current={selected || undefined}
      >
        <Animated size={32} animate={animate} />
        <span className="card__name">{name}</span>
      </button>
      <CopyButton className="card__copy" iconOnly label="Copy TSX" getText={() => loadSource(name, 'tsx')} />
    </div>
  )
})

const iconFromUrl = () => {
  const name = new URLSearchParams(location.search).get('icon')
  return name && animatedIcons[name] ? name : null
}

function PlayToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      className="play-toggle"
      aria-pressed={on}
      aria-label={on ? 'Pause animations' : 'Play animations'}
      onClick={() => onChange(!on)}
    >
      <BaseIcon nodes={nodesOf(on ? 'pause' : 'play')} size={16} />
      <span>{on ? 'Playing' : 'Play'}</span>
    </button>
  )
}

export function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  // touch screens have no hover, so there the icons can autoplay instead
  const mobile = useMediaQuery(MOBILE_QUERY)
  const [autoplayOn, setAutoplayOn] = useState(true)
  const autoplay = mobile && autoplayOn
  const [open, setOpen] = useState<string | null>(iconFromUrl)
  const docked = useMediaQuery(DOCKED_QUERY)
  const deferredQuery = useDeferredValue(query)

  // keep ?icon=<name> in the address bar so an open icon can be linked to
  useEffect(() => {
    const url = new URL(location.href)
    if (open) url.searchParams.set('icon', open)
    else url.searchParams.delete('icon')
    history.replaceState(null, '', url)
  }, [open])
  const close = useCallback(() => setOpen(null), [])

  // when the drawer closes, hand focus back to the card it was showing
  const lastOpen = useRef(open)
  useEffect(() => {
    const prev = lastOpen.current
    lastOpen.current = open
    if (open || !prev || (document.activeElement && document.activeElement !== document.body)) return
    document.querySelector<HTMLElement>(`[data-icon="${CSS.escape(prev)}"] .card__inner`)?.focus({ preventScroll: true })
  }, [open])

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return icons.filter((i) => {
      const isAnimated = Boolean(animatedIcons[i.name])
      if (filter === 'animated' && !isAnimated) return false
      if (filter === 'todo' && isAnimated) return false
      return !q || i.name.includes(q) || i.tags.some((t) => t.toLowerCase().includes(q))
    })
  }, [deferredQuery, filter])

  const pct = (animatedCount / icons.length) * 100

  // the grid keeps this icon in place when the drawer opening or closing reflows the columns
  const lastPicked = useRef(open)
  if (open) lastPicked.current = open

  const drawerOpen = Boolean(open && docked)
  const cardsAutoplay = autoplay && !(open && !docked)

  return (
    <>
      <div className={`app${drawerOpen ? ' app--drawer' : ''}`}>
        <header className="nav" id="top">
          <div className="nav__brand">
            <div className="brand__text">
              <h1 className="title-wrap">
                <Wordmark />
              </h1>
              <span className="nav__count">
                <strong>{animatedCount}</strong> of {icons.length} animated
              </span>
            </div>
            {mobile && <PlayToggle on={autoplayOn} onChange={setAutoplayOn} />}
          </div>

          <div className="controls">
            <input
              type="search"
              placeholder="Search icons…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search icons"
            />
            <div className="tabs" role="tablist">
              {(
                [
                  ['all', 'All', icons.length],
                  ['animated', 'Animated', animatedCount],
                  ['todo', 'To do', icons.length - animatedCount],
                ] as const
              ).map(([key, label, count]) => (
                <button key={key} role="tab" aria-selected={filter === key} onClick={() => setFilter(key)}>
                  {label}
                  <span className="tabs__count"> ({count})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="nav__progress" aria-hidden="true" style={{ width: `${Math.max(pct, 0.6)}%` }} />
        </header>

        <main className="grid">
          <VirtualGrid
            className="grid__cells"
            items={visible}
            getKey={(i) => i.name}
            anchor={lastPicked.current}
            render={(i) => (
              <IconCard
                name={i.name}
                nodes={i.nodes}
                autoplay={cardsAutoplay}
                selected={drawerOpen && open === i.name}
                onOpen={setOpen}
              />
            )}
          />
          {visible.length === 0 && <p className="empty">No icons match “{deferredQuery}”.</p>}
        </main>

        <footer className="footer">
          Icons by <a href="https://lucide.dev">Lucide</a> (ISC, v{version}).
        </footer>
      </div>

      {open && (docked ? <IconDrawer name={open} onClose={close} /> : <IconDialog key={open} name={open} onClose={close} />)}
    </>
  )
}
