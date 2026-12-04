import type { SVGProps } from 'react'

export interface BellRingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung, with speed lines: as the bell is yanked both motion arcs are wiped back into the bell; it swings hard
// from the top of its dome like bell, and at every turn the arc on the side it swings toward snaps back out
// while the other is wiped, so the lines chase the swing; the trailing clapper whacks the side and the bell
// shivers with each blow, and as the strikes die down both arcs are left drawn.
const css = `
.la-bell-ring .la-bell-ring__swing, .la-bell-ring .la-bell-ring__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-ring .la-bell-ring__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-ring:hover .la-bell-ring__swing, .la-bell-ring.la-on .la-bell-ring__swing { animation: la-bell-ring-swing 1.15s both; }
.la-bell-ring:hover .la-bell-ring__shiver, .la-bell-ring.la-on .la-bell-ring__shiver { animation: la-bell-ring-shiver 1.15s linear both; }
.la-bell-ring:hover .la-bell-ring__clapper, .la-bell-ring.la-on .la-bell-ring__clapper { animation: la-bell-ring-clapper 1.15s linear both; }
.la-bell-ring:hover .la-bell-ring__line-r, .la-bell-ring.la-on .la-bell-ring__line-r { animation: la-bell-ring-line-r 1.15s both; }
.la-bell-ring:hover .la-bell-ring__line-l, .la-bell-ring.la-on .la-bell-ring__line-l { animation: la-bell-ring-line-l 1.15s both; }
@keyframes la-bell-ring-line-r {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  11%, 15.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.89%, 25.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.33%, 36.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.76%, 46.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.2%, 57.13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.63%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bell-ring-line-l {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  11%, 25.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.33%, 36.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.76%, 46.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.2%, 57.13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.63%, 66.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.2%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bell-ring-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  17.39% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  27.83% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  38.26% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  48.7% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  59.13% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  68.7% { transform: rotate(2.2deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  77.39% { transform: rotate(-0.8deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-bell-ring-shiver {
  0% { transform: none; }
  27.83% { transform: none; }
  29.74% { transform: rotate(2.4deg); }
  31.65% { transform: rotate(-1.8deg); }
  33.57% { transform: rotate(1.2deg); }
  35.48% { transform: rotate(-0.72deg); }
  37.39% { transform: none; }
  38.26% { transform: none; }
  40.17% { transform: rotate(2deg); }
  42.09% { transform: rotate(-1.5deg); }
  44% { transform: rotate(1deg); }
  45.91% { transform: rotate(-0.6deg); }
  47.83% { transform: none; }
  48.7% { transform: none; }
  50.61% { transform: rotate(1.6deg); }
  52.52% { transform: rotate(-1.2deg); }
  54.43% { transform: rotate(0.8deg); }
  56.35% { transform: rotate(-0.48deg); }
  58.26% { transform: none; }
  59.13% { transform: none; }
  61.04% { transform: rotate(1deg); }
  62.96% { transform: rotate(-0.75deg); }
  64.87% { transform: rotate(0.5deg); }
  66.78% { transform: rotate(-0.3deg); }
  68.7% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-ring-clapper {
  0% { transform: none; }
  2.61% { transform: none; }
  5.22% { transform: rotate(-0.26deg); }
  7.83% { transform: rotate(-2.07deg); }
  10.43% { transform: rotate(-4.96deg); }
  13.04% { transform: rotate(-8deg); }
  15.65% { transform: rotate(-10.43deg); }
  18.26% { transform: rotate(-11.95deg); }
  20.87% { transform: rotate(-12.56deg); }
  23.48% { transform: rotate(-3.13deg); }
  26.09% { transform: rotate(7.27deg); }
  28.7% { transform: rotate(11.51deg); }
  31.3% { transform: rotate(12.56deg); }
  33.91% { transform: rotate(4.11deg); }
  36.52% { transform: rotate(-5.65deg); }
  39.13% { transform: rotate(-10.1deg); }
  41.74% { transform: rotate(-11.27deg); }
  44.35% { transform: rotate(-3.96deg); }
  46.96% { transform: rotate(3.95deg); }
  49.57% { transform: rotate(7.95deg); }
  52.17% { transform: rotate(9.11deg); }
  54.78% { transform: rotate(3.32deg); }
  57.39% { transform: rotate(-2.37deg); }
  60% { transform: rotate(-5.47deg); }
  62.61% { transform: rotate(-6.45deg); }
  65.22% { transform: rotate(-2.22deg); }
  67.83% { transform: rotate(1.44deg); }
  70.43% { transform: rotate(3.29deg); }
  73.04% { transform: rotate(3.16deg); }
  75.65% { transform: rotate(0.62deg); }
  78.26% { transform: rotate(-0.85deg); }
  80.87% { transform: rotate(-1.35deg); }
  83.48% { transform: rotate(-0.51deg); }
  86.09% { transform: rotate(-0.05deg); }
  88.7% { transform: none; }
  91.3% { transform: none; }
  93.04%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-ring .la-bell-ring__swing, .la-bell-ring .la-bell-ring__shiver, .la-bell-ring .la-bell-ring__clapper, .la-bell-ring .la-bell-ring__line-r, .la-bell-ring .la-bell-ring__line-l { animation: none !important; } }
`

export function BellRingIcon({ size = 24, animate, className, ...props }: BellRingIconProps) {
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
      className={`la-bell-ring${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-ring__swing">
        <g className="la-bell-ring__shiver">
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
          <path className="la-bell-ring__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
      <path className="la-bell-ring__line-r" pathLength={1} d="M22 8c0-2.3-.8-4.3-2-6" />
      <path className="la-bell-ring__line-l" pathLength={1} d="M4 2C2.8 3.7 2 5.7 2 8" />
    </svg>
  )
}

export default BellRingIcon
