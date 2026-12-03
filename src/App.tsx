import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import data from './generated/icons.json'
import { BaseIcon, type IconNode } from './BaseIcon'
import { animatedIcons } from './icons/animated'

type Filter = 'all' | 'animated' | 'todo'

const icons = data.icons as { name: string; tags: string[]; nodes: IconNode }[]
const animatedCount = icons.filter((i) => animatedIcons[i.name]).length

/** Drives the hero -> navbar morph: writes scroll progress (0..1) to the --p CSS variable. */
function useCollapseProgress() {
  useEffect(() => {
    const root = document.documentElement
    let distance = 1
    let frame = 0

    const measure = () => {
      const css = getComputedStyle(root)
      distance = Math.max(1, parseFloat(css.getPropertyValue('--h-full')) - parseFloat(css.getPropertyValue('--h-min')))
    }
    const update = () => {
      frame = 0
      const p = Math.min(1, Math.max(0, window.scrollY / distance))
      root.style.setProperty('--p', p.toFixed(4))
      root.dataset.collapsed = String(p >= 0.98)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(frame)
    }
  }, [])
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
  const [hovered, setHovered] = useState(false)
  const Activity = animatedIcons['activity']
  return (
    <a
      className="logo"
      href="#top"
      aria-label="Lucide Animated — back to top"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="logo__inner">
        <Activity size={18} animate={hovered} />
      </span>
    </a>
  )
}

function IconCard({ name, nodes }: { name: string; nodes: IconNode }) {
  const [hovered, setHovered] = useState(false)
  const Animated = animatedIcons[name]

  return (
    <div
      className={`card${Animated ? ' card--animated' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={Animated ? `${name} — animated, hover to play` : name}
    >
      <div className="card__inner">
        {Animated ? <Animated size={32} animate={hovered} /> : <BaseIcon nodes={nodes} size={32} />}
        <span className="card__name">{name}</span>
      </div>
    </div>
  )
}

export function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  useCollapseProgress()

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
        <div className="top__glow" aria-hidden="true" />
        <div className="top__bg" aria-hidden="true" />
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

      {/* The header is fixed; this spacer keeps the document height constant while it collapses. */}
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
