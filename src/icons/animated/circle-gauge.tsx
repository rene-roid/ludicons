import type { SVGProps } from 'react'

export interface CircleGaugeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened up: the needle sinks back round the dial to zero, then sweeps all the way to the end of the scale, filling
// the dial in solid behind it; then it eases back to its reading and the dial empties from zero up to the needle.
const css = `
.la-circle-gauge .la-circle-gauge__needle { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-gauge .la-circle-gauge__fx-pie { opacity: 0; }
.la-circle-gauge:hover .la-circle-gauge__needle, .la-circle-gauge.la-on .la-circle-gauge__needle { animation: la-circle-gauge-rev 1.05s both; }
.la-circle-gauge:hover .la-circle-gauge__fx-pie, .la-circle-gauge.la-on .la-circle-gauge__fx-pie { animation: la-circle-gauge-fill 1.05s both; }
@keyframes la-circle-gauge-rev {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: rotate(-180deg); animation-timing-function: linear; }
  30% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  62%, 67% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-circle-gauge-fill {
  0% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  62%, 67% { opacity: 1; stroke-dasharray: 204 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: -180; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: -180; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-gauge .la-circle-gauge__needle, .la-circle-gauge .la-circle-gauge__fx-pie { animation: none !important; } }
`

export function CircleGaugeIcon({ size = 24, animate, className, ...props }: CircleGaugeIconProps) {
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
      className={`la-circle-gauge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-gauge__fx-pie" pathLength={240} strokeWidth={6.4} strokeLinecap="butt" d="M7.76 16.24A6 6 0 1 1 17.8 13.55" />
      <path className="la-circle-gauge__needle" d="M13.4 10.6 19 5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
    </svg>
  )
}

export default CircleGaugeIcon
