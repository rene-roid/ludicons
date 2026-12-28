import { memo, Suspense, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BaseIcon, type IconNode } from './BaseIcon'
import { animatedIcons } from './icons/animated'
import { categories, icons, nodesOf, version, type Icon } from './data'
import { useHover, useIconPlay, useMediaQuery } from './hooks'
import { CopyButton, IconDialog, IconDrawer, shadcnCommand } from './IconPanel'
import { loadSource } from './source'
import { VirtualGrid } from './VirtualGrid'

const REPO_URL = 'https://github.com/rene-roid/ludicons'

type Show = 'all' | 'animated' | 'todo'

const MOBILE_QUERY = '(max-width: 900px), (hover: none)'
// wide enough to keep the grid beside a docked drawer; narrower screens get a bottom sheet
const DOCKED_QUERY = '(min-width: 721px)'
// below this the sidebar folds away into a sheet behind the menu button
const SIDEBAR_QUERY = '(min-width: 1024px)'
const IS_MAC = /Mac|iP(hone|ad|od)/.test(navigator.platform)

const isAnimated = (i: Icon) => Boolean(animatedIcons[i.name])
const animatedCount = icons.filter(isAnimated).length

// every view lists what's animated first, then the rest, each A to Z
const ordered = [...icons].sort((a, b) => Number(isAnimated(b)) - Number(isAnimated(a)) || a.name.localeCompare(b.name))

const SHOWS: { key: Show; label: string; icon: string }[] = [
  { key: 'all', label: 'All icons', icon: 'layout-grid' },
  { key: 'animated', label: 'Animated', icon: 'sparkles' },
  // gone once there is nothing left to animate
  ...(animatedCount < icons.length ? [{ key: 'todo' as const, label: 'To do', icon: 'circle-dashed' }] : []),
]
const matchesShow = (i: Icon, show: Show) => show === 'all' || (show === 'animated') === isAnimated(i)

const categoryBySlug = new Map(categories.map((c) => [c.slug, c]))

function GitHubLink() {
  return (
    <a className="btn btn--icon github-link" href={REPO_URL} target="_blank" rel="noreferrer" aria-label="Ludicons on GitHub" title="GitHub">
      {/* GitHub's mark: Lucide has no brand icons */}
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </a>
  )
}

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
  const { ref, animate } = useIconPlay<HTMLDivElement>(Boolean(Animated) && (hover || autoplay), { loop: autoplay })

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
      {/* a real link to the icon's own page, so it can be opened in a new tab and crawled; a plain click opens the panel */}
      <a
        href={iconPath(name)}
        className="card__inner"
        onClick={(e) => {
          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          onOpen(name)
        }}
        aria-label={`${name}: view code`}
        aria-current={selected || undefined}
      >
        <Suspense fallback={<BaseIcon nodes={nodes} size={32} />}>
          <Animated size={32} animate={animate} />
        </Suspense>
        <span className="card__name">{name}</span>
        <BaseIcon className="card__open" nodes={nodesOf('arrow-up-right')} size={14} aria-hidden="true" />
      </a>
      <div className="card__actions">
        <CopyButton className="card__copy" iconOnly label="Copy TSX" getText={() => loadSource(name, 'tsx')} />
        <CopyButton className="card__copy" iconOnly icon="terminal" label="Copy shadcn command" getText={() => shadcnCommand(name)} />
      </div>
    </div>
  )
})

/** A sidebar row. Its icon plays when the row is hovered, if that icon is animated. */
function SideItem({
  icon,
  label,
  count,
  current,
  onSelect,
}: {
  icon: string
  label: string
  count: number
  current: boolean
  onSelect: () => void
}) {
  const { hover, handlers } = useHover()
  const { ref, animate } = useIconPlay<HTMLButtonElement>(hover)
  // these icons come from all over the alphabet, so each loads its block only once its row is hovered
  const [hovered, setHovered] = useState(false)
  if (hover && !hovered) setHovered(true)
  const Animated = hovered ? animatedIcons[icon] : undefined
  const still = <BaseIcon nodes={nodesOf(icon)} size={16} aria-hidden="true" />
  return (
    <button
      ref={ref}
      type="button"
      className="side-item"
      aria-current={current || undefined}
      data-empty={count === 0 || undefined}
      onClick={onSelect}
      {...handlers}
    >
      {Animated ? (
        <Suspense fallback={still}>
          <Animated size={16} animate={animate} aria-hidden="true" />
        </Suspense>
      ) : (
        still
      )}
      <span className="side-item__label">{label}</span>
      <span className="side-item__count">{count}</span>
    </button>
  )
}

function Sidebar({
  show,
  category,
  onShow,
  onCategory,
  onClose,
}: {
  show: Show
  category: string | null
  onShow: (s: Show) => void
  onCategory: (c: string | null) => void
  onClose?: () => void
}) {
  // the category counts follow the Show filter, so "Animated" tells you where the animated ones are
  const counts = useMemo(() => {
    const m = new Map<string, number>()
    let all = 0
    for (const i of icons) {
      if (!matchesShow(i, show)) continue
      all++
      for (const c of i.categories) m.set(c, (m.get(c) ?? 0) + 1)
    }
    const of = (slug: string) => m.get(slug) ?? 0
    // biggest first, like a table of contents that leads with what you're most likely after
    const sorted = [...categories].sort((a, b) => of(b.slug) - of(a.slug) || a.title.localeCompare(b.title))
    return { all, of, sorted }
  }, [show])
  const pct = (animatedCount / icons.length) * 100

  return (
    <>
      <div className="sidebar__brand">
        <h1 className="title-wrap">
          <Wordmark />
        </h1>
        {onClose && (
          <button type="button" className="btn btn--icon btn--ghost" onClick={onClose} aria-label="Close menu">
            <BaseIcon nodes={nodesOf('x')} size={18} aria-hidden="true" />
          </button>
        )}
        <div className="sidebar__progress">
          <span className="nav__count">
            <strong>{animatedCount}</strong> of {icons.length} animated
          </span>
          <div className="meter" aria-hidden="true">
            <div className="meter__fill" style={{ width: `${Math.max(pct, 1)}%` }} />
          </div>
        </div>
      </div>

      <nav className="sidebar__scroll" aria-label="Filters">
        <h2 className="sidebar__label">Show</h2>
        {SHOWS.map((s) => (
          <SideItem
            key={s.key}
            icon={s.icon}
            label={s.label}
            count={s.key === 'all' ? icons.length : s.key === 'animated' ? animatedCount : icons.length - animatedCount}
            current={show === s.key}
            onSelect={() => onShow(s.key)}
          />
        ))}

        <h2 className="sidebar__label">Categories</h2>
        <SideItem icon="layers" label="All categories" count={counts.all} current={category === null} onSelect={() => onCategory(null)} />
        {counts.sorted.map((c) => (
          <SideItem
            key={c.slug}
            icon={c.icon}
            label={c.title}
            count={counts.of(c.slug)}
            current={category === c.slug}
            onSelect={() => onCategory(c.slug)}
          />
        ))}
      </nav>

      <footer className="sidebar__foot">
        Icons by <a href="https://lucide.dev">Lucide</a> (ISC, v{version}). Code on <a href={REPO_URL}>GitHub</a>
      </footer>
    </>
  )
}

/** Phones and narrow windows: the sidebar slides in over the page from the left. */
function SidebarSheet({ onClose, ...props }: Parameters<typeof Sidebar>[0] & { onClose: () => void }) {
  const sheet = useRef<HTMLElement>(null)
  useEffect(() => {
    sheet.current?.querySelector<HTMLElement>('.side-item[aria-current]')?.focus({ preventScroll: false })
    // captured and marked handled, so the docked code drawer underneath doesn't close on the same Escape
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      onClose()
    }
    document.addEventListener('keydown', onKey, true)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = overflow
    }
  }, [onClose])
  return (
    <div className="sheet">
      <div className="sheet__backdrop" onClick={onClose} />
      <aside ref={sheet} className="sidebar sidebar--sheet" aria-label="Filters" role="dialog" aria-modal="true">
        <Sidebar {...props} onClose={onClose} />
      </aside>
    </div>
  )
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

type Theme = 'light' | 'dark'
const DARK_QUERY = '(prefers-color-scheme: dark)'

/** Light or dark. Follows the system until you pick one, then remembers your pick. */
function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY)
    const onChange = () => {
      if (!localGet('ludicons:theme')) setTheme(mq.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="btn btn--icon theme-toggle"
      onClick={() => {
        setTheme(next)
        localSet('ludicons:theme', next)
      }}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <BaseIcon className="theme-toggle__sun" nodes={nodesOf('sun')} size={18} aria-hidden="true" />
      <BaseIcon className="theme-toggle__moon" nodes={nodesOf('moon')} size={18} aria-hidden="true" />
    </button>
  )
}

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

/**
 * The search box. Ctrl/⌘+F, Ctrl/⌘+K and / jump to it instead of the browser's find bar, selecting
 * what's already typed so the next keystrokes replace it. Escape clears it, then leaves it.
 */
function Search({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]')
      const combo = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'f' || e.key === 'k')
      const slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey
      if (!combo && !slash) return
      // a modal (the phone code sheet) makes the page inert; leave the browser's find alone there
      if (document.querySelector('dialog[open]')) return
      e.preventDefault()
      input.current?.focus()
      input.current?.select()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="search" data-filled={value ? '' : undefined} onMouseDown={(e) => {
      // a click on the padding or the icon still lands in the box
      if (e.target === e.currentTarget || (e.target as Element).closest('.search__icon')) {
        e.preventDefault()
        input.current?.focus()
      }
    }}>
      <BaseIcon className="search__icon" nodes={nodesOf('search')} size={17} aria-hidden="true" />
      <input
        ref={input}
        type="search"
        placeholder={`Search ${icons.length} icons…`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          e.preventDefault()
          if (value) onChange('')
          else input.current?.blur()
        }}
        aria-label="Search icons"
        aria-keyshortcuts={IS_MAC ? 'Meta+F Meta+K /' : 'Control+F Control+K /'}
      />
      {value ? (
        <button
          type="button"
          className="search__clear"
          onClick={() => {
            onChange('')
            input.current?.focus()
          }}
          aria-label="Clear search"
          title="Clear (Esc)"
        >
          <BaseIcon nodes={nodesOf('x')} size={14} strokeWidth={2.5} aria-hidden="true" />
        </button>
      ) : (
        <span className="search__keys" aria-hidden="true">
          <kbd>{IS_MAC ? '⌘' : 'Ctrl'}</kbd>
          <kbd>F</kbd>
        </span>
      )}
    </div>
  )
}

// an open icon lives at /icons/<name>, its own crawlable page; ?icon=<name> is the older form of the same link
const iconPath = (name: string) => `/icons/${name}`
const HOME_TITLE = 'Ludicons · Animated Lucide icons for React'
/** Matches the title the build gives each icon page (plugins/seo.mjs). */
const iconTitle = (name: string) => `Animated ${name.replace(/-/g, ' ')} icon for React · Ludicons`

const readUrl = () => {
  const p = new URLSearchParams(location.search)
  const icon = location.pathname.match(/^\/icons\/([a-z0-9-]+)\/?$/)?.[1] ?? p.get('icon')
  const show = p.get('show')
  const category = p.get('category')
  return {
    icon: icon && animatedIcons[icon] ? icon : null,
    show: (SHOWS.some((s) => s.key === show) ? show : 'all') as Show,
    category: category && categoryBySlug.has(category) ? category : null,
  }
}

export function App() {
  const initial = useMemo(readUrl, [])
  const [query, setQuery] = useState('')
  const [show, setShow] = useState<Show>(initial.show)
  const [category, setCategory] = useState<string | null>(initial.category)
  // touch screens have no hover, so there the icons can autoplay instead
  const mobile = useMediaQuery(MOBILE_QUERY)
  const [autoplayOn, setAutoplayOn] = useState(true)
  const autoplay = mobile && autoplayOn
  const [open, setOpen] = useState<string | null>(initial.icon)
  const docked = useMediaQuery(DOCKED_QUERY)
  const wide = useMediaQuery(SIDEBAR_QUERY)
  const [sheetOpen, setSheetOpen] = useState(false)
  const deferredQuery = useDeferredValue(query)

  // keep the open icon (/icons/<name>), ?show= and ?category= in the address bar so a view can be linked to
  useEffect(() => {
    const url = new URL(location.href)
    const set = (k: string, v: string | null) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k))
    url.pathname = open ? iconPath(open) : '/'
    set('show', show === 'all' ? null : show)
    set('category', category)
    set('icon', null)
    history.replaceState(null, '', url)
    document.title = open ? iconTitle(open) : HOME_TITLE
  }, [show, category, open])
  const close = useCallback(() => setOpen(null), [])
  const closeSheet = useCallback(() => setSheetOpen(false), [])
  useEffect(() => {
    if (wide) setSheetOpen(false)
  }, [wide])

  const pick = (next: () => void) => {
    next()
    setSheetOpen(false)
    window.scrollTo({ top: 0 })
  }
  const pickShow = (s: Show) => pick(() => setShow(s))
  const pickCategory = (c: string | null) => pick(() => setCategory(c))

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
    return ordered.filter(
      (i) =>
        matchesShow(i, show) &&
        (!category || i.categories.includes(category)) &&
        (!q || i.name.includes(q) || i.tags.some((t) => t.toLowerCase().includes(q))),
    )
  }, [deferredQuery, show, category])

  const pct = (animatedCount / icons.length) * 100

  // the grid keeps this icon in place when the drawer opening or closing reflows the columns
  const lastPicked = useRef(open)
  if (open) lastPicked.current = open

  const drawerOpen = Boolean(open && docked)
  const cardsAutoplay = autoplay && !(open && !docked) && !sheetOpen

  const title = category ? categoryBySlug.get(category)!.title : SHOWS.find((s) => s.key === show)!.label
  const visibleAnimated = visible.filter(isAnimated).length
  const q = deferredQuery.trim()
  const summary = q
    ? `${visible.length} matching “${q}”`
    : show === 'animated'
      ? `${visible.length} animated`
      : show === 'todo'
        ? `${visible.length} still to animate`
        : `${visible.length} icons · ${visibleAnimated} animated`
  const filterChip = category && show !== 'all' ? SHOWS.find((s) => s.key === show)!.label : null

  const sidebarProps = { show, category, onShow: pickShow, onCategory: pickCategory }

  return (
    <>
      <div className={`shell${drawerOpen ? ' shell--drawer' : ''}${wide ? ' shell--wide' : ''}`} id="top">
        {wide && (
          <aside className="sidebar">
            <Sidebar {...sidebarProps} />
          </aside>
        )}

        <div className="main">
          <header className="topbar">
            {!wide && (
              <div className="topbar__brand">
                <button
                  type="button"
                  className="btn btn--icon"
                  onClick={() => setSheetOpen(true)}
                  aria-label="Show filters and categories"
                  aria-expanded={sheetOpen}
                >
                  <BaseIcon nodes={nodesOf('panel-left')} size={18} aria-hidden="true" />
                </button>
                <h1 className="title-wrap">
                  <Wordmark />
                </h1>
                <span className="nav__count">
                  <strong>{animatedCount}</strong>/{icons.length}
                </span>
                {mobile && <PlayToggle on={autoplayOn} onChange={setAutoplayOn} />}
                <GitHubLink />
                <ThemeToggle />
              </div>
            )}
            <div className="topbar__row">
              <Search value={query} onChange={setQuery} />
              {wide && mobile && <PlayToggle on={autoplayOn} onChange={setAutoplayOn} />}
              <a className="btn btn--ghost topbar__link" href="https://lucide.dev/icons/" target="_blank" rel="noreferrer">
                lucide.dev ↗
              </a>
              {wide && <GitHubLink />}
              {wide && <ThemeToggle />}
            </div>
            <div className="nav__progress" aria-hidden="true" style={{ width: `${Math.max(pct, 0.6)}%` }} />
          </header>

          <main className="grid">
            <div className="grid__head">
              <h2 className="grid__title">{title}</h2>
              {filterChip && (
                <button type="button" className="chip" onClick={() => setShow('all')} title="Show every icon in this category">
                  {filterChip}
                  <BaseIcon nodes={nodesOf('x')} size={12} aria-hidden="true" />
                </button>
              )}
              <span className="grid__summary">{summary}</span>
            </div>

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
            {visible.length === 0 && (
              <div className="empty">
                <BaseIcon nodes={nodesOf('search-x')} size={32} aria-hidden="true" />
                <p className="empty__title">No icons found</p>
                <p className="empty__text">
                  {q
                    ? `Nothing ${category ? `in ${title} ` : ''}matches “${q}”. Try a different or simpler keyword.`
                    : `Nothing ${show === 'animated' ? 'animated' : 'left to animate'} in ${title} yet.`}
                </p>
                <div className="empty__actions">
                  {category && (
                    <button type="button" className="btn" onClick={() => setCategory(null)}>
                      Search all categories
                    </button>
                  )}
                  {show !== 'all' && (
                    <button type="button" className="btn" onClick={() => setShow('all')}>
                      Include all icons
                    </button>
                  )}
                  {q && (
                    <button type="button" className="btn btn--ghost" onClick={() => setQuery('')}>
                      Clear search
                    </button>
                  )}
                </div>
              </div>
            )}
          </main>

          {!wide && (
            <footer className="footer">
              Icons by <a href="https://lucide.dev">Lucide</a> (ISC, v{version}). Code on <a href={REPO_URL}>GitHub</a>.
            </footer>
          )}
        </div>
      </div>

      {sheetOpen && !wide && <SidebarSheet {...sidebarProps} onClose={closeSheet} />}
      {open && (docked ? <IconDrawer name={open} onClose={close} /> : <IconDialog key={open} name={open} onClose={close} />)}
    </>
  )
}
