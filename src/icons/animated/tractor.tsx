import type { SVGProps } from 'react'

export interface TractorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driving: spokes come out of the hub of the big wheel and turn as it rolls, the ground runs by underneath, and they
// draw back into the hub as the tractor comes to a stop.
const css = `
.la-tractor .la-tractor__fx-spokes { opacity: 0; transform-box: view-box; transform-origin: 7px 15px; }
.la-tractor .la-tractor__fx-spoke-arm { opacity: 0; }
.la-tractor .la-tractor__fx-road { opacity: 0; }
.la-tractor:hover .la-tractor__fx-spokes, .la-tractor.la-on .la-tractor__fx-spokes { animation: la-tractor-fx-spokes 1s both; }
.la-tractor:hover .la-tractor__fx-spoke-arm, .la-tractor.la-on .la-tractor__fx-spoke-arm { animation: la-tractor-fx-spoke-arm 1s both; }
.la-tractor:hover .la-tractor__fx-road, .la-tractor.la-on .la-tractor__fx-road { animation: la-tractor-fx-road 1s both; }
@keyframes la-tractor-fx-spokes {
  0% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  3% { opacity: 1; }
  96% { opacity: 1; transform: rotate(270deg); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-tractor-fx-spoke-arm {
  0% { opacity: 1; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 70% { opacity: 1; stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; }
}
@keyframes la-tractor-fx-road {
  0% { opacity: 0; stroke-dashoffset: 16; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.45, .1, .6, .9); }
  80% { opacity: 1; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dashoffset: -19; }
}
@media (prefers-reduced-motion: reduce) { .la-tractor .la-tractor__fx-spokes, .la-tractor .la-tractor__fx-spoke-arm, .la-tractor .la-tractor__fx-road { animation: none !important; } }
`

export function TractorIcon({ size = 24, animate, className, ...props }: TractorIconProps) {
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
      className={`la-tractor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20" />
      <path d="M16 18h-5" />
      <path d="M18 5a1 1 0 0 0-1 1v5.573" />
      <path d="M3 4h8.129a1 1 0 0 1 .99.863L13 11.246" />
      <path d="M4 11V4" />
      <path d="M7 15h.01" />
      <path d="M8 10.1V4" />
      <circle cx="18" cy="18" r="2" />
      <circle cx="7" cy="15" r="5" />
      <g className="la-tractor__fx-spokes">
        <path className="la-tractor__fx-spoke-arm" pathLength={1} d="M2.8 15h8.4" />
        <path className="la-tractor__fx-spoke-arm" pathLength={1} d="M7 10.8v8.4" />
      </g>
      <path className="la-tractor__fx-road" pathLength={18} strokeDasharray="2.5 3.5 2.5 3.5 2.5 100" d="M21 23H3" />
    </svg>
  )
}

export default TractorIcon
