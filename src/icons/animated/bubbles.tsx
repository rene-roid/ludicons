import type { SVGProps } from 'react'

export interface BubblesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pop!: the right bubble swells and quivers, stretching one way and the other, then pops: it is gone in a blink and
// four bold burst lines fly out of its corners, jostling the other two bubbles away; a fresh bubble is
// then blown up in its place from nothing.
const css = `
.la-bubbles__pop { transform-box: fill-box; transform-origin: center; }
.la-bubbles__big { transform-box: fill-box; transform-origin: center; }
.la-bubbles__small { transform-box: fill-box; transform-origin: center; }
.la-bubbles__fx-burst { opacity: 0; }
.la-bubbles:hover .la-bubbles__pop, .la-bubbles.la-on .la-bubbles__pop { animation: la-bubbles-swell 1s both, la-bubbles-gone 1s steps(1, end) both; }
.la-bubbles:hover .la-bubbles__big, .la-bubbles.la-on .la-bubbles__big { animation: la-bubbles-jostle-big 1s both; }
.la-bubbles:hover .la-bubbles__small, .la-bubbles.la-on .la-bubbles__small { animation: la-bubbles-jostle-small 1s both; }
.la-bubbles:hover .la-bubbles__fx-burst, .la-bubbles.la-on .la-bubbles__fx-burst { animation: la-bubbles-burst 1s both; }
@keyframes la-bubbles-swell {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  19.2% { transform: scale(1.1); stroke-width: 1.82px; animation-timing-function: ease-in-out; }
  26.4% { transform: scale(1.14, 1.04); stroke-width: 1.82px; animation-timing-function: ease-in-out; }
  33.6% { transform: scale(1.04, 1.14); stroke-width: 1.82px; animation-timing-function: ease-in-out; }
  40.68% { transform: scale(1.12); stroke-width: 1.82px; animation-timing-function: steps(1, end); }
  40.8%, 60% { transform: scale(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  93.6%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-bubbles-gone {
  0% { opacity: 1; }
  40.8% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@keyframes la-bubbles-burst {
  0%, 40.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  40.8% { opacity: 1; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  60.6%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-bubbles-jostle-big {
  0%, 40.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.2% { transform: translate(-.7px, .4px) scale(1.05, .95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  79.2%, 100% { transform: none; }
}
@keyframes la-bubbles-jostle-small {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { transform: translate(-.9px, .3px) scale(.95, 1.05); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  79.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bubbles .la-bubbles__pop, .la-bubbles .la-bubbles__big, .la-bubbles .la-bubbles__small, .la-bubbles .la-bubbles__fx-burst { animation: none !important; } }
`

export function BubblesIcon({ size = 24, animate, className, ...props }: BubblesIconProps) {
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
      className={`la-bubbles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bubbles__big">
        <path d="M7.001 15.085A1.5 1.5 0 0 1 9 16.5" />
        <circle cx="7.5" cy="16.5" r="5.5" />
      </g>
      <circle className="la-bubbles__pop" cx="18.5" cy="8.5" r="3.5" />
      <circle className="la-bubbles__small" cx="7.5" cy="4.5" r="2.5" />
      {/* the burst: four bold lines flying out diagonally from where the bubble was */}
      <path className="la-bubbles__fx-burst" pathLength={1} d="m20.62 6.38 1.42-1.42" />
      <path className="la-bubbles__fx-burst" pathLength={1} d="m20.62 10.62 1.42 1.42" />
      <path className="la-bubbles__fx-burst" pathLength={1} d="m16.38 10.62-1.42 1.42" />
      <path className="la-bubbles__fx-burst" pathLength={1} d="m16.38 6.38-1.42-1.42" />
    </svg>
  )
}

export default BubblesIcon
