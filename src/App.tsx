import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import data from './generated/icons.json'
import { BaseIcon, type IconNode } from './BaseIcon'
import { animatedIcons } from './icons/animated'

type Filter = 'all' | 'animated' | 'todo'

const icons = data.icons as { name: string; tags: string[]; nodes: IconNode }[]
const MOBILE_QUERY = '(max-width: 900px), (hover: none)'
const animatedCount = icons.filter((i) => animatedIcons[i.name]).length

const REST_MS = 1000

const finiteAnimations = (el: Element | null) =>
  (el?.getAnimations({ subtree: true }) ?? []).filter(
    (a) => a.effect?.getComputedTiming().iterations !== Infinity,
  )

/**
 * Loops an icon's entry animation while `active`: play, wait for it to end, rest REST_MS, play again.
 * Turning it off never cuts a play short; the current one finishes first. Infinite animations
 * (like the rainbow border) are ignored.
 */
function useAnimationLoop<T extends HTMLElement>(active: boolean) {
  const ref = useRef<T>(null)
  const [on, setOn] = useState(false)
  const activeRef = useRef(active)
  const mounted = useRef(false)
  const looping = useRef(false)
  activeRef.current = active

  useEffect(() => {
    mounted.current = true
    return () => void (mounted.current = false)
  }, [])

  useEffect(() => {
    if (!active || looping.current) return
    looping.current = true
    const loop = async () => {
      const keepGoing = () => activeRef.current && mounted.current
      while (keepGoing()) {
        setOn(true)
        // two frames: React commits the class, then the browser creates the CSS animations
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
        await Promise.all(finiteAnimations(ref.current).map((a) => a.finished.catch(() => undefined)))
        setOn(false)
        if (!keepGoing()) break
        await new Promise((r) => setTimeout(r, REST_MS))
      }
      looping.current = false
    }
    loop()
  }, [active])

  return { ref, animate: on }
}

function useHover() {
  const [hover, setHover] = useState(false)
  return { hover, handlers: { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) } }
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return matches
}

function AnimatedWord({ text }: { text: string }) {
  return (
    <span className="word" aria-label={text}>
      {[...text].map((char, i) => (
        <span key={i} className="word__letter" aria-hidden="true" style={{ '--i': i } as CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  )
}

function Logo() {
  const { hover, handlers } = useHover()
  const { ref, animate } = useAnimationLoop<HTMLAnchorElement>(hover)
  const Activity = animatedIcons['activity']
  return (
    <a
      ref={ref}
      className="logo"
      href="#top"
      aria-label="Lucide Animated — back to top"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      {...handlers}
    >
      <span className="logo__inner">
        <Activity size={22} strokeWidth={2.25} animate={animate} />
      </span>
    </a>
  )
}

function IconCard({ name, nodes, autoplay }: { name: string; nodes: IconNode; autoplay: boolean }) {
  const { hover, handlers } = useHover()
  const Animated = animatedIcons[name]
  const { ref, animate } = useAnimationLoop<HTMLDivElement>(Boolean(Animated) && (hover || autoplay))

  return (
    <div ref={ref} className={`card${Animated ? ' card--animated' : ''}`} {...handlers}>
      <div className="card__inner">
        {Animated ? <Animated size={32} animate={animate} /> : <BaseIcon nodes={nodes} size={32} />}
        <span className="card__name">{name}</span>
      </div>
    </div>
  )
}

const nodesOf = (name: string) => icons.find((i) => i.name === name)!.nodes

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

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return icons.filter((i) => {
      const isAnimated = Boolean(animatedIcons[i.name])
      if (filter === 'animated' && !isAnimated) return false
      if (filter === 'todo' && isAnimated) return false
      return !q || i.name.includes(q) || i.tags.some((t) => t.toLowerCase().includes(q))
    })
  }, [query, filter])

  const pct = (animatedCount / icons.length) * 100

  return (
    <>
      <header className="nav" id="top">
        <div className="nav__brand">
          <Logo />
          <div className="brand__text">
            <h1 className="title">
              <span>Lucide</span> <AnimatedWord text="Animated" />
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
        {visible.map((i) => (
          <IconCard key={i.name} name={i.name} nodes={i.nodes} autoplay={autoplay} />
        ))}
        {visible.length === 0 && <p className="empty">No icons match “{query}”.</p>}
      </main>

      <footer className="footer">
        Icons by <a href="https://lucide.dev">Lucide</a> (ISC, v{data.version}).
      </footer>
    </>
  )
}
