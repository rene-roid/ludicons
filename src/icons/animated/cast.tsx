import type { SVGProps } from 'react'

export interface CastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Casting to the screen: the signal waves pull in toward the device in the corner, then roll out one step: the
// outer wave runs out until it bridges the gap in the screen's frame (scale 1.5 about the dot lands its ends
// exactly on the frame's open ends), closing the screen for a moment, and is drawn into the frame in one piece,
// sliding down into the bottom edge; the inner wave rolls out into the outer wave's place (scale 2
// lands on the same ends) and hands over to it, and a fresh inner wave blooms out of the dot.
// Every wave keeps a 2-unit stroke (stroke-width is 2 / scale).
const css = `
.la-cast__outer, .la-cast__inner { transform-box: view-box; transform-origin: 2px 20px; }
.la-cast:hover .la-cast__outer, .la-cast.la-on .la-cast__outer { animation: la-cast-outer .9s both; }
.la-cast:hover .la-cast__inner, .la-cast.la-on .la-cast__inner { animation: la-cast-inner .9s both; }
@keyframes la-cast-outer {
  0% { transform: none; stroke-width: 2; animation-timing-function: ease-in-out; }
  14% { transform: scale(.8); stroke-width: 2.5; animation-timing-function: cubic-bezier(.5, 0, .75, 1); }
  36% { transform: scale(1.5); stroke-width: 1.333; }
  40% { transform: scale(1.5); stroke-width: 1.333; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  52% { transform: scale(1.5); stroke-width: 1.333; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
  52.1%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 0; stroke-dashoffset: 0; }
}
@keyframes la-cast-inner {
  0% { transform: none; stroke-width: 2; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: scale(.8); stroke-width: 2.5; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  44%, 52% { transform: scale(2); stroke-width: 1; opacity: 1; }
  52.1% { transform: scale(.45); stroke-width: 2; opacity: 0; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  57% { opacity: 1; }
  86%, 100% { transform: none; stroke-width: 2; opacity: 1; }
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
