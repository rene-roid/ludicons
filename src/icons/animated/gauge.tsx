import { type SVGProps } from 'react'

export interface GaugeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Measuring: the needle drops to zero and sweeps right round the dial, filling it in behind it, up to the top of the
// scale; then it comes back to its reading while the ink closes up behind it.
const css = `
.la-gauge .la-gauge__needle { transform-box: view-box; transform-origin: 12px 14px; }
.la-gauge .la-gauge__fx-pie { opacity: 0; }
.la-gauge:hover .la-gauge__needle, .la-gauge.la-on .la-gauge__needle { animation: la-gauge-needle 1.05s both; }
.la-gauge:hover .la-gauge__fx-pie, .la-gauge.la-on .la-gauge__fx-pie { animation: la-gauge-pie 1.05s both; }
@keyframes la-gauge-needle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 22.86% { transform: rotate(-165deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  57.14%, 64.76% { transform: rotate(75deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29%, 100% { transform: none; }
}
@keyframes la-gauge-pie {
  0% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.86% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  57.14%, 64.76% { opacity: 1; stroke-dasharray: 240 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: -165; animation-timing-function: steps(1, end); }
  94.48%, 100% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: -165; }
}
@media (prefers-reduced-motion: reduce) { .la-gauge .la-gauge__needle, .la-gauge .la-gauge__fx-pie { animation: none !important; } }
`

export function GaugeIcon({ size = 24, animate, className, ...props }: GaugeIconProps) {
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
      className={`la-gauge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-gauge__fx-pie" pathLength="240" strokeWidth={7} strokeLinecap="butt" d="M8.97 15.75A3.5 3.5 0 1 1 15.03 15.75" />
      <path className="la-gauge__needle" d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  )
}

export default GaugeIcon
