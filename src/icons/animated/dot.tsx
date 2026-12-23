import type { SVGProps } from 'react'

export interface DotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped in the water: the dot ducks, leaps up high, falls back and plunges in, throwing out one round ripple that thins away to the
// edges as the dot floats up to its place.
const css = `
.la-dot .la-dot__fx-ripple { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-dot:hover .la-dot__dot, .la-dot.la-on .la-dot__dot { animation: la-dot-dot 1.05s both; }
.la-dot:hover .la-dot__fx-ripple, .la-dot.la-on .la-dot__fx-ripple { animation: la-dot-ripple 1.05s both; }
@keyframes la-dot-dot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(2px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  36%, 40% { transform: translateY(-8.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  56% { transform: translateY(1.5px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-dot-ripple {
  0%, 54% { opacity: 0; transform: scale(.36); stroke-width: 5.5px; animation-timing-function: steps(1, start); }
  54.1% { opacity: 1; transform: scale(.36); stroke-width: 5.5px; animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  74% { opacity: 1; transform: scale(.82); stroke-width: 2px; animation-timing-function: linear; }
  95% { opacity: 1; transform: scale(1); stroke-width: .1px; animation-timing-function: steps(1, start); }
  95.1%, 100% { opacity: 0; transform: scale(1); stroke-width: .1px; }
}
@media (prefers-reduced-motion: reduce) { .la-dot .la-dot__dot, .la-dot .la-dot__fx-ripple { animation: none !important; } }
`

export function DotIcon({ size = 24, animate, className, ...props }: DotIconProps) {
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
      className={`la-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-dot__fx-ripple" cx="12" cy="12" r="11" />
      <circle className="la-dot__dot" cx="12" cy="12" r="1" />
    </svg>
  )
}

export default DotIcon
