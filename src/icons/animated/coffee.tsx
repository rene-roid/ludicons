import type { SVGProps } from 'react'

export interface CoffeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh coffee, set down: the mug is lifted a little and set down on the table with a clunk (a rigid dip of a unit,
// no squash: it is a cup), and the jolt sends the steam off it: each steam line rises a little as it quickly thins away
// into its top end, and fresh steam rises up out of the coffee in its place, each new line already two-thirds grown just
// above the rim and growing upward as it climbs to the old one's spot. All three at once, so the swap is one quick puff.
// No fades, nothing leaves the frame. On the
// last frame the new lines hand back to Lucide's, which sit exactly where they stop.
const css = `
.la-coffee .la-coffee__fx-new-l, .la-coffee .la-coffee__fx-new-m, .la-coffee .la-coffee__fx-new-r { opacity: 0; }
.la-coffee:hover .la-coffee__mug, .la-coffee.la-on .la-coffee__mug { animation: la-coffee-set 1.1s both; }
.la-coffee:hover .la-coffee__old-l, .la-coffee.la-on .la-coffee__old-l { animation: la-coffee-away 1.1s both; }
.la-coffee:hover .la-coffee__old-m, .la-coffee.la-on .la-coffee__old-m { animation: la-coffee-away 1.1s both; }
.la-coffee:hover .la-coffee__old-r, .la-coffee.la-on .la-coffee__old-r { animation: la-coffee-away 1.1s both; }
.la-coffee:hover .la-coffee__new-l, .la-coffee.la-on .la-coffee__new-l { animation: la-coffee-rise 1.1s both; }
.la-coffee:hover .la-coffee__new-m, .la-coffee.la-on .la-coffee__new-m { animation: la-coffee-rise 1.1s both; }
.la-coffee:hover .la-coffee__new-r, .la-coffee.la-on .la-coffee__new-r { animation: la-coffee-rise 1.1s both; }
.la-coffee:hover .la-coffee__fx-new-l, .la-coffee.la-on .la-coffee__fx-new-l { animation: la-coffee-grow 1.1s both; }
.la-coffee:hover .la-coffee__fx-new-m, .la-coffee.la-on .la-coffee__fx-new-m { animation: la-coffee-grow 1.1s both; }
.la-coffee:hover .la-coffee__fx-new-r, .la-coffee.la-on .la-coffee__fx-new-r { animation: la-coffee-grow 1.1s both; }
@keyframes la-coffee-set {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 30% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-coffee-away {
  0%, 25% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  32% { transform: translateY(-.8px); opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  32.1%, 99.9% { transform: none; opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-coffee-rise {
  0%, 32% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-coffee-grow {
  0%, 32% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .35; animation-timing-function: steps(1, end); }
  32.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .35; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  80%, 99.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-coffee .la-coffee__mug, .la-coffee .la-coffee__old-l, .la-coffee .la-coffee__old-m, .la-coffee .la-coffee__old-r, .la-coffee .la-coffee__new-l, .la-coffee .la-coffee__new-m, .la-coffee .la-coffee__new-r, .la-coffee .la-coffee__fx-new-l, .la-coffee .la-coffee__fx-new-m, .la-coffee .la-coffee__fx-new-r { animation: none !important; } }
`

export function CoffeeIcon({ size = 24, animate, className, ...props }: CoffeeIconProps) {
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
      className={`la-coffee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-coffee__old-m" pathLength={1} d="M10 2v2" />
      <path className="la-coffee__old-r" pathLength={1} d="M14 2v2" />
      <path className="la-coffee__old-l" pathLength={1} d="M6 2v2" />
      {/* fresh steam, rising out of the coffee: drawn from its foot while it climbs to the old line's place */}
      <g className="la-coffee__new-l">
        <path className="la-coffee__fx-new-l" pathLength={1} d="M6 4V2" />
      </g>
      <g className="la-coffee__new-m">
        <path className="la-coffee__fx-new-m" pathLength={1} d="M10 4V2" />
      </g>
      <g className="la-coffee__new-r">
        <path className="la-coffee__fx-new-r" pathLength={1} d="M14 4V2" />
      </g>
      <path className="la-coffee__mug" d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
    </svg>
  )
}

export default CoffeeIcon
