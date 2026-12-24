import { type SVGProps } from 'react'

export interface CircleSpeedLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off at speed: the ring is drawn back and the speed lines are pulled in behind it, then it shoots forward and
// the lines stream away behind it, slowing down until they stand still again.
const css = `
.la-circle-speed-lines:hover .la-circle-speed-lines__ring, .la-circle-speed-lines.la-on .la-circle-speed-lines__ring { animation: la-circle-speed-lines-ring 0.88s both; }
.la-circle-speed-lines:hover .la-circle-speed-lines__mid, .la-circle-speed-lines.la-on .la-circle-speed-lines__mid { animation: la-circle-speed-lines-mid 0.88s both; }
.la-circle-speed-lines:hover .la-circle-speed-lines__low, .la-circle-speed-lines.la-on .la-circle-speed-lines__low { animation: la-circle-speed-lines-low 0.88s both; }
.la-circle-speed-lines:hover .la-circle-speed-lines__high, .la-circle-speed-lines.la-on .la-circle-speed-lines__high { animation: la-circle-speed-lines-high 0.88s both; }
@keyframes la-circle-speed-lines-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.59%, 27.27% { transform: translate(-5px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  45.45%, 63.64% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.18%, 100% { transform: none; }
}
@keyframes la-circle-speed-lines-mid {
  0% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: linear; }
  32.95% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  89.77% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: -2.3; animation-timing-function: steps(1, end); }
  90.34%, 100% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; }
}
@keyframes la-circle-speed-lines-low {
  0% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: linear; }
  40.91% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  97.73% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: -2.3; animation-timing-function: steps(1, end); }
  98.3%, 100% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; }
}
@keyframes la-circle-speed-lines-high {
  0% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: linear; }
  36.93% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 1.08; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  93.75% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: -2.3; animation-timing-function: steps(1, end); }
  94.32%, 100% { stroke-dasharray: 1.05 1.25; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-speed-lines .la-circle-speed-lines__ring, .la-circle-speed-lines .la-circle-speed-lines__mid, .la-circle-speed-lines .la-circle-speed-lines__low, .la-circle-speed-lines .la-circle-speed-lines__high { animation: none !important; } }
`

export function CircleSpeedLinesIcon({ size = 24, animate, className, ...props }: CircleSpeedLinesIconProps) {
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
      className={`la-circle-speed-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-speed-lines__mid" pathLength={1} d="M6 12H2" />
      <path className="la-circle-speed-lines__low" pathLength={1} d="M7.338 17H4" />
      <path className="la-circle-speed-lines__high" pathLength={1} d="M7.338 7H3.5" />
      <circle className="la-circle-speed-lines__ring" cx="16" cy="12" r="6" />
    </svg>
  )
}

export default CircleSpeedLinesIcon
