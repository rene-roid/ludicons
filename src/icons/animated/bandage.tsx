import type { SVGProps } from 'react'

export interface BandageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Patched up: the plaster's right end is peeled up off the skin (hinged at the left pad, foreshortened as it
// lifts), then slapped back down so it squashes and the pad's holes splay apart, then a thumb rubs it in,
// dragging it back and forth until it sticks.
const css = `
.la-bandage .la-bandage__strip { transform-box: view-box; transform-origin: 4px 12px; }
.la-bandage:hover .la-bandage__strip, .la-bandage.la-on .la-bandage__strip { animation: la-bandage-slap 1.1s both; }
.la-bandage:hover .la-bandage__dot-1, .la-bandage.la-on .la-bandage__dot-1 { animation: la-bandage-splay 1.1s both; --x: -1; --y: -1; }
.la-bandage:hover .la-bandage__dot-2, .la-bandage.la-on .la-bandage__dot-2 { animation: la-bandage-splay 1.1s both; --x: -1; --y: 1; }
.la-bandage:hover .la-bandage__dot-3, .la-bandage.la-on .la-bandage__dot-3 { animation: la-bandage-splay 1.1s both; --x: 1; --y: -1; }
.la-bandage:hover .la-bandage__dot-4, .la-bandage.la-on .la-bandage__dot-4 { animation: la-bandage-splay 1.1s both; --x: 1; --y: 1; }
@keyframes la-bandage-slap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-6deg) scaleX(.96); animation-timing-function: ease-in-out; }
  26%, 30% { transform: rotate(-10deg) scaleX(.92); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: rotate(1.5deg) scale(1.01, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: rotate(-.8deg) scale(1, 1.05); animation-timing-function: ease-in-out; }
  48% { transform: scale(1, .98); animation-timing-function: ease-in-out; }
  54% { transform: none; animation-timing-function: ease-in-out; }
  61% { transform: skewX(-7deg); animation-timing-function: ease-in-out; }
  68% { transform: skewX(6deg); animation-timing-function: ease-in-out; }
  75% { transform: skewX(-4deg); animation-timing-function: ease-in-out; }
  82% { transform: skewX(2deg); animation-timing-function: ease-in-out; }
  89%, 100% { transform: none; }
}

@keyframes la-bandage-splay {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: translate(calc(var(--x) * .9px), calc(var(--y) * .9px)); animation-timing-function: ease-in-out; }
  44% { transform: translate(calc(var(--x) * -.3px), calc(var(--y) * -.3px)); animation-timing-function: ease-in-out; }
  51% { transform: translate(calc(var(--x) * .1px), calc(var(--y) * .1px)); animation-timing-function: ease-in-out; }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bandage .la-bandage__strip, .la-bandage .la-bandage__dot-1, .la-bandage .la-bandage__dot-2, .la-bandage .la-bandage__dot-3, .la-bandage .la-bandage__dot-4 { animation: none !important; } }
`

export function BandageIcon({ size = 24, animate, className, ...props }: BandageIconProps) {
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
      className={`la-bandage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bandage__strip">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M18 6v12" />
        <path d="M6 6v12" />
        <path className="la-bandage__dot-1" d="M10 10.01h.01" />
        <path className="la-bandage__dot-2" d="M10 14.01h.01" />
        <path className="la-bandage__dot-3" d="M14 10.01h.01" />
        <path className="la-bandage__dot-4" d="M14 14.01h.01" />
      </g>
    </svg>
  )
}

export default BandageIcon
