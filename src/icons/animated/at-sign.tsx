import type { SVGProps } from 'react'

export interface AtSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rope trick: the swirl is a lasso. It is reeled in until only the stem and its hook are left while the
// sign winds back, then it is cast out in one whip round the "a", cinches it tight (the "a" squeezes)
// and the sign is yanked back and forth before it settles.
const css = `
.la-at-sign .la-at-sign__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-at-sign .la-at-sign__a { transform-box: fill-box; transform-origin: center; }
.la-at-sign:hover .la-at-sign__sign, .la-at-sign.la-on .la-at-sign__sign { animation: la-at-sign-whip 1.1s both; }
.la-at-sign:hover .la-at-sign__rope, .la-at-sign.la-on .la-at-sign__rope { animation: la-at-sign-rope 1.1s both; }
.la-at-sign:hover .la-at-sign__a, .la-at-sign.la-on .la-at-sign__a { animation: la-at-sign-cinch 1.1s both; }
@keyframes la-at-sign-rope {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .4); }
  24%, 32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .77; animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-at-sign-whip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: rotate(16deg) scale(.92); }
  32% { transform: rotate(18deg) scale(.92); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  54% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  63% { transform: rotate(8deg) scale(.95); animation-timing-function: ease-in-out; }
  73% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-at-sign-cinch {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { transform: scale(1.14); animation-timing-function: ease-in-out; }
  82% { transform: scale(.95); animation-timing-function: ease-in-out; }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-at-sign .la-at-sign__sign, .la-at-sign .la-at-sign__rope, .la-at-sign .la-at-sign__a { animation: none !important; } }
`

export function AtSignIcon({ size = 24, animate, className, ...props }: AtSignIconProps) {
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
      className={`la-at-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-at-sign__sign">
        <circle className="la-at-sign__a" cx="12" cy="12" r="4" />
        <path className="la-at-sign__rope" pathLength={1} d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
      </g>
    </svg>
  )
}

export default AtSignIcon
