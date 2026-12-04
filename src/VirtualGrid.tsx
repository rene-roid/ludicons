import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Metrics = { cols: number; stride: number; gap: number }

const OVERSCAN_PX = 600

/**
 * A responsive grid that only mounts the rows near the viewport, so 2000+ icons cost about as
 * much as the hundred on screen. Column width, row height and gap come from the CSS custom
 * properties --cell-min, --row and --gap on the element, so the stylesheet stays in charge of
 * the layout. When the column count changes (a drawer opens, the window resizes), the page
 * scrolls so `anchor` (if it's on screen, else the first row in view) stays where it was.
 */
export function VirtualGrid<T>({
  items,
  getKey,
  render,
  anchor,
  className,
}: {
  items: T[]
  getKey: (item: T) => string
  render: (item: T) => ReactNode
  anchor?: string | null
  className?: string
}) {
  const sizer = useRef<HTMLDivElement>(null)
  const [metrics, setMetrics] = useState<Metrics>({ cols: 1, stride: 114, gap: 10 })
  const [range, setRange] = useState<[number, number]>([0, 0])
  const metricsRef = useRef(metrics)
  const rowsRef = useRef(0)
  rowsRef.current = Math.ceil(items.length / metrics.cols)

  const updateRange = useCallback(() => {
    const el = sizer.current
    if (!el) return
    const { stride } = metricsRef.current
    const above = -el.getBoundingClientRect().top
    const start = Math.max(0, Math.floor((above - OVERSCAN_PX) / stride))
    const end = Math.min(rowsRef.current, Math.ceil((above + window.innerHeight + OVERSCAN_PX) / stride))
    setRange((r) => (r[0] === start && r[1] === end ? r : [start, end]))
  }, [])

  // read the layout from CSS whenever the grid's width changes
  useLayoutEffect(() => {
    const el = sizer.current!
    const measure = () => {
      const css = getComputedStyle(el)
      const min = parseFloat(css.getPropertyValue('--cell-min')) || 112
      const gap = parseFloat(css.getPropertyValue('--gap')) || 10
      const row = parseFloat(css.getPropertyValue('--row')) || 104
      const cols = Math.max(1, Math.floor((el.clientWidth + gap) / (min + gap)))
      const stride = row + gap
      setMetrics((m) => (m.cols === cols && m.stride === stride && m.gap === gap ? m : { cols, stride, gap }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // keep the anchor icon in place when the columns reflow
  const anchorIndex = anchor ? items.findIndex((i) => getKey(i) === anchor) : -1
  useLayoutEffect(() => {
    const prev = metricsRef.current
    metricsRef.current = metrics
    if (prev.cols !== metrics.cols && sizer.current) {
      const top = sizer.current.getBoundingClientRect().top
      const firstInView = Math.max(0, Math.floor(-top / prev.stride)) * prev.cols
      const anchorTop = top + Math.floor(anchorIndex / prev.cols) * prev.stride
      const anchorInView = anchorIndex >= 0 && anchorTop > -prev.stride && anchorTop < window.innerHeight
      const keep = anchorInView ? anchorIndex : firstInView
      const before = Math.floor(keep / prev.cols) * prev.stride
      const after = Math.floor(keep / metrics.cols) * metrics.stride
      if (keep > 0) window.scrollBy(0, after - before)
    }
    updateRange()
    // anchorIndex is read at reflow time on purpose; changing the selection alone shouldn't scroll
  }, [metrics, updateRange])

  // the list changed (search, filter): recompute which rows are in view
  useLayoutEffect(updateRange, [items, updateRange])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        updateRange()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [updateRange])

  const { cols, stride, gap } = metrics
  const rows = Math.ceil(items.length / cols)
  const [start, end] = range
  const shown = items.slice(start * cols, Math.min(end, rows) * cols)

  return (
    <div ref={sizer} className={className} style={{ height: rows ? rows * stride - gap : 0 }}>
      <div
        className="vgrid__window"
        style={{ transform: `translateY(${start * stride}px)`, gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {shown.map((item) => (
          <Fragment key={getKey(item)}>{render(item)}</Fragment>
        ))}
      </div>
    </div>
  )
}

