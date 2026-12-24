import { useCallback, useEffect, useRef, useState } from 'react'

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
 * Plays an icon's animation while `active`. By default once per activation, like a hover on a real page: it plays
 * through and then rests until `active` goes off and on again. With `loop` it rests REST_MS and plays again.
 * Turning `active` off never cuts a play short; the current one finishes first. Infinite animations
 * (like the rainbow border) are ignored. `rate` speeds every play up or slows it down.
 * `replay` starts the animation over, or plays it once if it is at rest.
 */
export function useIconPlay<T extends HTMLElement>(active: boolean, { loop = false, rate = 1 } = {}) {
  const ref = useRef<T>(null)
  const [on, setOn] = useState(false)
  const activeRef = useRef(active)
  const loopRef = useRef(loop)
  const rateRef = useRef(rate)
  const mounted = useRef(false)
  const running = useRef(false)
  const wake = useRef<() => void>(undefined)
  activeRef.current = active
  loopRef.current = loop
  rateRef.current = rate

  // a new rate applies to the play in progress too
  useEffect(() => setPlaybackRate(ref.current, rate), [rate])

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      wake.current?.()
    }
  }, [])

  const start = useCallback(() => {
    running.current = true
    const finished = () =>
      Promise.all(finiteAnimations(ref.current).map((a) => a.finished.catch(() => undefined)))
    const run = async () => {
      const keepGoing = () => activeRef.current && mounted.current
      do {
        setOn(true)
        // two frames: React commits the class, then the browser creates the CSS animations
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
        setPlaybackRate(ref.current, rateRef.current)
        await finished()
        if (!loopRef.current && keepGoing()) {
          // stay on until the pointer leaves. Dropping the class now would let the icon's own :hover play it again
          await new Promise<void>((r) => (wake.current = r))
          wake.current = undefined
          await finished()
        }
        setOn(false)
        if (!keepGoing()) break
        await new Promise((r) => setTimeout(r, REST_MS))
      } while (keepGoing())
      running.current = false
    }
    run()
  }, [])

  useEffect(() => {
    if (!active) wake.current?.()
    else if (!running.current) start()
  }, [active, start])

  const replay = useCallback(() => {
    if (!running.current) return start()
    for (const a of finiteAnimations(ref.current)) {
      a.currentTime = 0
      a.play()
    }
  }, [start])

  return { ref, animate: on, replay }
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
