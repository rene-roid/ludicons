import type { SVGProps } from 'react'

export interface LayoutGridCirclesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved on one place: the four circles draw together a little and travel round the middle to the next corner,
// clockwise, each one ending exactly where its neighbour was.
const css = `
.la-layout-grid-circles .la-layout-grid-circles__round, .la-layout-grid-circles .la-layout-grid-circles__tuck { transform-box: view-box; transform-origin: 12px 12px; }
.la-layout-grid-circles:hover .la-layout-grid-circles__round, .la-layout-grid-circles.la-on .la-layout-grid-circles__round { animation: la-layout-grid-circles-round 0.9s both; }
.la-layout-grid-circles:hover .la-layout-grid-circles__tuck, .la-layout-grid-circles.la-on .la-layout-grid-circles__tuck { animation: la-layout-grid-circles-tuck 0.9s both; }
@keyframes la-layout-grid-circles-round {
  0%, 3.33% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  95.56% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  99.44%, 100% { transform: none; }
}
@keyframes la-layout-grid-circles-tuck {
  0%, 3.33% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.11%, 37.78% { transform: scale(.88); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid-circles .la-layout-grid-circles__round, .la-layout-grid-circles .la-layout-grid-circles__tuck { animation: none !important; } }
`

export function LayoutGridCirclesIcon({ size = 24, animate, className, ...props }: LayoutGridCirclesIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-layout-grid-circles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layout-grid-circles__round">
        <g className="la-layout-grid-circles__tuck">
          <circle cx="17.5" cy="17.5" r="3.5" />
          <circle cx="17.5" cy="6.5" r="3.5" />
          <circle cx="6.5" cy="17.5" r="3.5" />
          <circle cx="6.5" cy="6.5" r="3.5" />
        </g>
      </g>
    </svg>
  )
}

export default LayoutGridCirclesIcon
