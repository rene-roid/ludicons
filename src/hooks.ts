import { useEffect, useRef, useState } from 'react'

const REST_MS = 1000

const finiteAnimations = (el: Element | null) =>
  (el?.getAnimations({ subtree: true }) ?? []).filter(
    (a) => a.effect?.getComputedTiming().iterations !== Infinity,
  )

/** Plays every finite animation under `el` at `rate` (2 = twice as fast). */
export function setPlaybackRate(el: Element | null, rate: number) {
  for (const a of finiteAnimations(el)) if (a.playbackRate !== rate) a.playbackRate = rate
}

/**
 * Loops an icon's entry animation while `active`: play, wait for it to end, rest REST_MS, play again.
 * Turning it off never cuts a play short; the current one finishes first. Infinite animations
 * (like the rainbow border) are ignored. `rate` speeds every play up or slows it down.
 */
export function useAnimationLoop<T extends HTMLElement>(active: boolean, rate = 1) {
  const ref = useRef<T>(null)
  const [on, setOn] = useState(false)
  const activeRef = useRef(active)
  const rateRef = useRef(rate)
  const mounted = useRef(false)
  const looping = useRef(false)
  activeRef.current = active
  rateRef.current = rate

  // a new rate applies to the play in progress too
  useEffect(() => setPlaybackRate(ref.current, rate), [rate])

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
        setPlaybackRate(ref.current, rateRef.current)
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

export function useHover() {
  const [hover, setHover] = useState(false)
  return { hover, handlers: { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) } }
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return matches
}
