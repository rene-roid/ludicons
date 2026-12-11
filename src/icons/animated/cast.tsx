import type { SVGProps } from 'react'

export interface CastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Casting to the screen: the signal waves pull in toward the device in the corner, then roll out one step toward
// the screen: the outer wave runs on out into the open corner of the screen and fades away there, its ends
// drawing in so it never touches the frame; the inner wave rolls out into the outer wave's place (scale 2
// about the dot lands it exactly there) and hands over to it, and a fresh inner wave fades in from the dot.
// Every wave keeps a 2-unit stroke (stroke-width is 2 / scale).
const css = `
.la-cast__outer, .la-cast__inner { transform-box: view-box; transform-origin: 2px 20px; }
.la-cast:hover .la-cast__outer, .la-cast.la-on .la-cast__outer { animation: la-cast-outer .9s both; }
.la-cast:hover .la-cast__inner, .la-cast.la-on .la-cast__inner { animation: la-cast-inner .9s both; }
@keyframes la-cast-outer {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: scale(.78); stroke-width: 2.564; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .75, 1); }
  24% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  34% { transform: scale(1.32); stroke-width: 1.515; animation-timing-function: ease-out; }
  36% { stroke-dasharray: .7 2; stroke-dashoffset: -.15; opacity: 1; }
  46% { transform: scale(1.42); stroke-width: 1.408; stroke-dasharray: .6 2; stroke-dashoffset: -.2; opacity: 0; }
  46.1%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-cast-inner {
  0% { transform: none; stroke-width: 2; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: scale(.78); stroke-width: 2.564; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  40%, 46% { transform: scale(2); stroke-width: 1; opacity: 1; }
  46.1% { transform: scale(.45); stroke-width: 2; opacity: 0; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  50% { opacity: 1; }
  82%, 100% { transform: none; stroke-width: 2; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-cast .la-cast__outer, .la-cast .la-cast__inner { animation: none !important; } }
`

export function CastIcon({ size = 24, animate, className, ...props }: CastIconProps) {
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
      className={`la-cast${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
      <path className="la-cast__outer" pathLength={1} d="M2 12a9 9 0 0 1 8 8" />
      <path className="la-cast__inner" d="M2 16a5 5 0 0 1 4 4" />
      <line x1="2" x2="2.01" y1="20" y2="20" />
    </svg>
  )
}

export default CastIcon
