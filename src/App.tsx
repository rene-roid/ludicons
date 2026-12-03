import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import data from './generated/icons.json'
import { BaseIcon, type IconNode } from './BaseIcon'
import { animatedIcons } from './icons/animated'

type Filter = 'all' | 'animated' | 'todo'

const icons = data.icons as { name: string; tags: string[]; nodes: IconNode }[]
const animatedCount = icons.filter((i) => animatedIcons[i.name]).length

/**
 * Toggles hero <-> navbar from the scroll *direction*, so it reacts before you get anywhere:
 * the first bit of downward scroll collapses it, and scrolling up expands it a little before the top
 * (EXPAND_BELOW), so the hero is already open when you arrive. The morph itself is a short CSS
 * transition on the registered --p property.
 */
const EXPAND_BELOW = 120

function useCollapsedHeader() {
  useEffect(() => {
    const root = document.documentElement
    let lastY = window.scrollY
    let collapsed = lastY > 0
    root.dataset.collapsed = String(collapsed)

    const onScroll = () => {
      const y = window.scrollY
      const down = y > lastY
      lastY = y
      const next = y <= 0 ? false : down ? true : y < EXPAND_BELOW ? false : collapsed
      if (next !== collapsed) {
        collapsed = next
        root.dataset.collapsed = String(collapsed)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}

/**
 * Hover state for an animated icon that never cuts an animation short: leaving starts no new
 * animation, but the current one plays to the end before `animate` drops back to false.
 * Infinite animations (like the rainbow border) are ignored.
 */
function usePlayThroughHover<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const inside = useRef(false)
  const [animate, setAnimate] = useState(false)

  const onMouseEnter = () => {
    inside.current = true
    setAnimate(true)
  }
  const onMouseLeave = () => {
    inside.current = false
    const running = (ref.current?.getAnimations({ subtree: true }) ?? []).filter(
      (a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations !== Infinity,
    )
    Promise.all(running.map((a) => a.finished.catch(() => undefined))).then(() => {
      if (!inside.current) setAnimate(false)
    })
  }
  return { ref, animate, handlers: { onMouseEnter, onMouseLeave } }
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
  const { ref, animate, handlers } = usePlayThroughHover<HTMLAnchorElement>()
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
        <Activity size={18} animate={animate} />
      </span>
    </a>
  )
}

function IconCard({ name, nodes }: { name: string; nodes: IconNode }) {
  const { ref, animate, handlers } = usePlayThroughHover<HTMLDivElement>()
  const Animated = animatedIcons[name]

  return (
    <div
      ref={ref}
      className={`card${Animated ? ' card--animated' : ''}`}
      {...handlers}
      title={Animated ? `${name} — animated, hover to play` : name}
    >
      <div className="card__inner">
        {Animated ? <Animated size={32} animate={animate} /> : <BaseIcon nodes={nodes} size={32} />}
        <span className="card__name">{name}</span>
      </div>
    </div>
  )
}

export function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  useCollapsedHeader()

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
      <header className="top" id="top">
        <div className="top__bg" aria-hidden="true" />
        <div className="top__glow" aria-hidden="true" />
        <div className="top__progress" aria-hidden="true" style={{ width: `${Math.max(pct, 0.6)}%` }} />

        <Logo />

        <h1 className="title">
          <span>Lucide</span> <AnimatedWord text="Animated" />
        </h1>

        <div className="intro">
          <p>
            Every <a href="https://lucide.dev/icons/">Lucide</a> icon, getting a hover animation one by one. Icons with
            a rainbow border are animated — hover them.
          </p>
          <div className="meter" aria-label={`${animatedCount} of ${icons.length} icons animated`}>
            <div className="meter__bar" style={{ width: `${Math.max(pct, 0.6)}%` }} />
          </div>
          <p className="meter__label">
            <strong>{animatedCount}</strong> / {icons.length} animated
          </p>
        </div>

        <div className="controls">
          <input
            type="search"
            placeholder={`Search ${icons.length} icons…`}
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
      </header>

      {/* The header is fixed; this spacer shrinks with it so the grid stays glued to its bottom edge. */}
      <div className="spacer" aria-hidden="true" />

      <main className="grid">
        {visible.map((i) => (
          <IconCard key={i.name} name={i.name} nodes={i.nodes} />
        ))}
        {visible.length === 0 && <p className="empty">No icons match “{query}”.</p>}
      </main>

      <footer className="footer">
        Icons by <a href="https://lucide.dev">Lucide</a> (ISC, v{data.version}).
      </footer>
    </>
  )
}
