import type { SVGProps } from 'react'

export interface FanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the blades wind back a touch, whirl up to full speed for two whole turns, and at full speed gusts of
// wind are flung off all four corners before the fan runs down again.
const css = `
.la-fan { overflow: visible; }
.la-fan .la-fan__blades { transform-box: view-box; transform-origin: 12px 12px; }
.la-fan .la-fan__fx-gust-1, .la-fan .la-fan__fx-gust-2 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-fan:hover .la-fan__blades, .la-fan.la-on .la-fan__blades { animation: la-fan-blades 1.25s both; }
.la-fan:hover .la-fan__fx-gust-1, .la-fan.la-on .la-fan__fx-gust-1 { animation: la-fan-gust-1 1.25s both; }
.la-fan:hover .la-fan__fx-gust-2, .la-fan.la-on .la-fan__fx-gust-2 { animation: la-fan-gust-2 1.25s both; }
@keyframes la-fan-blades {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.42, 0, .3, 1); }
  99.9% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-fan-gust-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: .65 2; stroke-dashoffset: 0; transform: rotate(-20deg) scale(.96); animation-timing-function: linear; }
  36% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: linear; }
  48% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.5; transform: rotate(32deg) scale(1.08); animation-timing-function: steps(1, end); }
  48.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-fan-gust-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .65 2; stroke-dashoffset: 0; transform: rotate(-20deg) scale(.96); animation-timing-function: linear; }
  58% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: linear; }
  70% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.5; transform: rotate(32deg) scale(1.08); animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fan .la-fan__blades, .la-fan .la-fan__fx-gust-1, .la-fan .la-fan__fx-gust-2 { animation: none !important; } }
`

export function FanIcon({ size = 24, animate, className, ...props }: FanIconProps) {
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
      className={`la-fan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fan__blades" d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z" />
      <path d="M12 12v.01" />
      <g className="la-fan__fx-gust-1">
        <path className="la-fan__fx-gust-1-curl" pathLength={1} d="M23.52,18.65Q22.68,21.96 19.9,24.64" />
        <path className="la-fan__fx-gust-1-curl" pathLength={1} d="M5.35,23.52Q2.04,22.68 -0.64,19.9" />
        <path className="la-fan__fx-gust-1-curl" pathLength={1} d="M0.48,5.35Q1.32,2.04 4.1,-0.64" />
        <path className="la-fan__fx-gust-1-curl" pathLength={1} d="M18.65,0.48Q21.96,1.32 24.64,4.1" />
      </g>
      <g className="la-fan__fx-gust-2">
        <path className="la-fan__fx-gust-2-curl" pathLength={1} d="M23.52,18.65Q22.68,21.96 19.9,24.64" />
        <path className="la-fan__fx-gust-2-curl" pathLength={1} d="M5.35,23.52Q2.04,22.68 -0.64,19.9" />
        <path className="la-fan__fx-gust-2-curl" pathLength={1} d="M0.48,5.35Q1.32,2.04 4.1,-0.64" />
        <path className="la-fan__fx-gust-2-curl" pathLength={1} d="M18.65,0.48Q21.96,1.32 24.64,4.1" />
      </g>
    </svg>
  )
}

export default FanIcon
