import type { SVGProps } from 'react'

export interface BeerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cheers: the mug is drawn back and swung forward into a clink (a spark flashes off its rim); the foam head
// carries on with the jolt, leaps off the glass and slops back down with a squash while the mug rocks to rest.
const css = `
.la-beer { overflow: visible; }
.la-beer .la-beer__mug { transform-box: view-box; transform-origin: 11px 13px; }
.la-beer .la-beer__foam { transform-box: fill-box; transform-origin: 50% 100%; }
.la-beer .la-beer__fx-spark { opacity: 0; }
.la-beer:hover .la-beer__mug, .la-beer.la-on .la-beer__mug { animation: la-beer-clink 1.1s both; }
.la-beer:hover .la-beer__foam, .la-beer.la-on .la-beer__foam { animation: la-beer-slop 1.1s both; }
.la-beer:hover .la-beer__fx-spark, .la-beer.la-on .la-beer__fx-spark { animation: la-beer-spark 1.1s ease-out both; }
@keyframes la-beer-clink {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translateX(.6px) rotate(9deg) scale(.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateX(-1px) rotate(-14deg) scale(.9); animation-timing-function: ease-out; }
  42% { transform: translateX(-.4px) rotate(-5deg) scale(.93); animation-timing-function: ease-in-out; }
  54% { transform: rotate(4deg) scale(.97); animation-timing-function: ease-in-out; }
  66% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(.8deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-beer-slop {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: translate(-.3px, -2.2px) rotate(-8deg) scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: translate(.3px, .3px) scale(1.07, .8); animation-timing-function: ease-out; }
  64% { transform: translateY(-.5px) scale(.96, 1.06); animation-timing-function: ease-in-out; }
  74% { transform: scale(1.02, .97); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-beer-spark {
  0%, 32% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  34% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .6; }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  54%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-beer .la-beer__mug, .la-beer .la-beer__foam, .la-beer .la-beer__fx-spark { animation: none !important; } }
`

export function BeerIcon({ size = 24, animate, className, ...props }: BeerIconProps) {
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
      className={`la-beer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beer__mug">
        <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
        <path d="M9 12v6" />
        <path d="M13 12v6" />
        <path className="la-beer__foam" d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5" />
        <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
      </g>
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.5} d="M2.4 11.8H.2" />
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.5} d="M2.6 9.4 1 8.2" />
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.5} d="M2.6 14.2 1 15.4" />
    </svg>
  )
}

export default BeerIcon
