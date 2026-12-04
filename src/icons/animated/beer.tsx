import type { SVGProps } from 'react'

export interface BeerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cheers: the mug is drawn back and swung forward into a clink (a spark flashes off its rim); the foam head
// carries on with the jolt, leaps off the glass and slops back down with a squash while the mug rocks to rest.
const css = `
.la-beer .la-beer__mug { transform-box: view-box; transform-origin: 11px 13px; }
.la-beer .la-beer__foam { transform-box: fill-box; transform-origin: 50% 100%; }
.la-beer .la-beer__fx-spark { opacity: 0; }
.la-beer:hover .la-beer__mug, .la-beer.la-on .la-beer__mug { animation: la-beer-clink .9s both; }
.la-beer:hover .la-beer__foam, .la-beer.la-on .la-beer__foam { animation: la-beer-slop .9s both; }
.la-beer:hover .la-beer__fx-spark, .la-beer.la-on .la-beer__fx-spark { animation: la-beer-spark .9s ease-out both; }
@keyframes la-beer-clink {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24% { transform: translateX(.6px) rotate(16deg) scale(.92); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translateX(-1px) rotate(-14deg) scale(.9); animation-timing-function: ease-out; }
  45% { transform: translateX(-.4px) rotate(-4deg) scale(.93); animation-timing-function: ease-in-out; }
  57% { transform: rotate(4deg) scale(.97); animation-timing-function: ease-in-out; }
  68% { transform: rotate(-1.8deg); animation-timing-function: ease-in-out; }
  79% { transform: rotate(.6deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-beer-slop {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translate(-.8px, -1.4px) rotate(-10deg); animation-timing-function: ease-in-out; }
  52% { transform: translate(-.9px, -1.5px) rotate(-11deg) scale(1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translate(.3px, .3px) scale(1.12, .74); animation-timing-function: ease-out; }
  68% { transform: translateY(-.7px) scale(.95, 1.07); animation-timing-function: ease-in-out; }
  78% { transform: scale(1.02, .97); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-beer-spark {
  0%, 35% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; }
  44% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  51% { opacity: 1; transform: translateX(-.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.5%, 100% { opacity: 0; transform: translateX(-.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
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
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.75} d="M2.8 11.8H1" />
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.75} d="M2.9 9.3 1.2 7.9" />
      <path className="la-beer__fx-spark" pathLength={1} strokeWidth={1.75} d="M2.9 14.3 1.2 15.7" />
    </svg>
  )
}

export default BeerIcon
