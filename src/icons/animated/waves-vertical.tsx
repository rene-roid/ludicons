import { type SVGProps } from 'react'

export interface WavesVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rising heat: the three wisps climb by one bend, each a little behind the one on its left. Lucide's line is hidden
// meanwhile and a longer copy runs through the same window.
const css = `
.la-waves-vertical .la-waves-vertical__fx-run-1, .la-waves-vertical .la-waves-vertical__fx-run-2, .la-waves-vertical .la-waves-vertical__fx-run-3 { opacity: 0; }
.la-waves-vertical:hover .la-waves-vertical__fx-run-1, .la-waves-vertical.la-on .la-waves-vertical__fx-run-1 { animation: la-waves-vertical-fx-run-1 1s both; }
.la-waves-vertical:hover .la-waves-vertical__wave-1, .la-waves-vertical.la-on .la-waves-vertical__wave-1 { animation: la-waves-vertical-wave-1 1s both; }
.la-waves-vertical:hover .la-waves-vertical__fx-run-2, .la-waves-vertical.la-on .la-waves-vertical__fx-run-2 { animation: la-waves-vertical-fx-run-2 1s both; }
.la-waves-vertical:hover .la-waves-vertical__wave-2, .la-waves-vertical.la-on .la-waves-vertical__wave-2 { animation: la-waves-vertical-wave-2 1s both; }
.la-waves-vertical:hover .la-waves-vertical__fx-run-3, .la-waves-vertical.la-on .la-waves-vertical__fx-run-3 { animation: la-waves-vertical-fx-run-3 1s both; }
.la-waves-vertical:hover .la-waves-vertical__wave-3, .la-waves-vertical.la-on .la-waves-vertical__wave-3 { animation: la-waves-vertical-wave-3 1s both; }
@keyframes la-waves-vertical-fx-run-1 {
  0% { opacity: 0; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1%, 0.2% { opacity: 1; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78% { opacity: 1; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: steps(1, end); }
  78.4%, 100% { opacity: 0; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; }
}
@keyframes la-waves-vertical-wave-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  78.2%, 100% { opacity: 1; }
}
@keyframes la-waves-vertical-fx-run-2 {
  0% { opacity: 0; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1%, 7% { opacity: 1; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87% { opacity: 1; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: steps(1, end); }
  87.4%, 100% { opacity: 0; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; }
}
@keyframes la-waves-vertical-wave-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 1; }
}
@keyframes la-waves-vertical-fx-run-3 {
  0% { opacity: 0; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1%, 14% { opacity: 1; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: steps(1, end); }
  96.4%, 100% { opacity: 0; transform: translateY(-10px); stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; }
}
@keyframes la-waves-vertical-wave-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-vertical .la-waves-vertical__fx-run-1, .la-waves-vertical .la-waves-vertical__wave-1, .la-waves-vertical .la-waves-vertical__fx-run-2, .la-waves-vertical .la-waves-vertical__wave-2, .la-waves-vertical .la-waves-vertical__fx-run-3, .la-waves-vertical .la-waves-vertical__wave-3 { animation: none !important; } }
`

export function WavesVerticalIcon({ size = 24, animate, className, ...props }: WavesVerticalIconProps) {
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
      className={`la-waves-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-waves-vertical__wave-1" d="M5 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__wave-2" d="M12 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__wave-3" d="M19 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__fx-run-1" pathLength={3} d="M5 2q2 2.5 0 5t0 5 0 5 0 5 0 5 0 5" />
      <path className="la-waves-vertical__fx-run-2" pathLength={3} d="M12 2q2 2.5 0 5t0 5 0 5 0 5 0 5 0 5" />
      <path className="la-waves-vertical__fx-run-3" pathLength={3} d="M19 2q2 2.5 0 5t0 5 0 5 0 5 0 5 0 5" />
    </svg>
  )
}

export default WavesVerticalIcon
