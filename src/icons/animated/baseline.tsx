import type { SVGProps } from 'react'

export interface BaselineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snap to the baseline: the letter is pulled up off its line and dangles, tilting, while the line strains up
// toward it; then it is yanked back down feet first like a magnet, stretching on the way, clacks flush with a squash
// and the line gives under it.
const css = `
.la-baseline__letter { transform-box: view-box; transform-origin: 12px 16px; }
.la-baseline__line { transform-box: fill-box; transform-origin: center; }
.la-baseline:hover .la-baseline__letter, .la-baseline.la-on .la-baseline__letter { animation: la-baseline-snap 1s both; }
.la-baseline:hover .la-baseline__line, .la-baseline.la-on .la-baseline__line { animation: la-baseline-give 1s both; }
@keyframes la-baseline-snap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  20% { transform: translateY(-2.6px) rotate(-14deg); animation-timing-function: ease-in-out; }
  30% { transform: translateY(-2.7px) rotate(9deg); animation-timing-function: ease-in-out; }
  39% { transform: translateY(-2.6px) rotate(-4deg); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  45% { transform: translateY(-.6px) scale(.9, 1.12); animation-timing-function: linear; }
  48% { transform: translateY(1.6px) scale(1.18, .78); animation-timing-function: ease-out; }
  56% { transform: translateY(1.4px) scale(1.14, .82); animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  67% { transform: translateY(-.8px) scale(.95, 1.06); animation-timing-function: ease-in-out; }
  77% { transform: translateY(.2px) scale(1.03, .98); animation-timing-function: ease-in-out; }
  88% { transform: scale(.995, 1.005); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-baseline-give {
  0%, 26% { transform: none; animation-timing-function: ease-in-out; }
  40% { transform: translateY(-1.5px) scaleX(.94); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  48% { transform: translateY(1.7px) scaleX(1.07); animation-timing-function: ease-out; }
  56% { transform: translateY(1.5px) scaleX(1.06); animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  67% { transform: translateY(-.7px) scaleX(.98); animation-timing-function: ease-in-out; }
  77% { transform: translateY(.2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baseline .la-baseline__letter, .la-baseline .la-baseline__line { animation: none !important; } }
`

export function BaselineIcon({ size = 24, animate, className, ...props }: BaselineIconProps) {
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
      className={`la-baseline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-baseline__line" d="M4 20h16" />
      <g className="la-baseline__letter">
        <path d="m6 16 6-12 6 12" />
        <path d="M8 12h8" />
      </g>
    </svg>
  )
}

export default BaselineIcon
