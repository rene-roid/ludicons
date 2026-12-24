import { type SVGProps } from 'react'

export interface WavesLadderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the pool: the water rolls by while the rungs take the weight of a step, first the lower one and then the
// upper one, and let go again. Lucide's line is hidden meanwhile and a longer copy runs through the same window.
const css = `
.la-waves-ladder .la-waves-ladder__fx-run { opacity: 0; }
.la-waves-ladder:hover .la-waves-ladder__wave, .la-waves-ladder.la-on .la-waves-ladder__wave { animation: la-waves-ladder-wave 1.05s both; }
.la-waves-ladder:hover .la-waves-ladder__fx-run, .la-waves-ladder.la-on .la-waves-ladder__fx-run { animation: la-waves-ladder-fx-run 1.05s both; }
.la-waves-ladder:hover .la-waves-ladder__rung-1, .la-waves-ladder.la-on .la-waves-ladder__rung-1 { animation: la-waves-ladder-rung-1 1.05s both; }
.la-waves-ladder:hover .la-waves-ladder__rung-2, .la-waves-ladder.la-on .la-waves-ladder__rung-2 { animation: la-waves-ladder-rung-2 1.05s both; }
@keyframes la-waves-ladder-wave {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  91.62%, 100% { opacity: 1; }
}
@keyframes la-waves-ladder-fx-run {
  0% { opacity: 0; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: steps(1, end); }
  0.1%, 0.19% { opacity: 1; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.43% { opacity: 1; transform: translateX(10px); stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  91.81%, 100% { opacity: 0; transform: translateX(10px); stroke-dasharray: 2.01 9; stroke-dashoffset: 0; }
}
@keyframes la-waves-ladder-rung-1 {
  0%, 17.14% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57% { transform: translateY(1px); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-waves-ladder-rung-2 {
  0%, 40.95% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.38% { transform: translateY(1px); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.38%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-ladder .la-waves-ladder__wave, .la-waves-ladder .la-waves-ladder__fx-run, .la-waves-ladder .la-waves-ladder__rung-1, .la-waves-ladder .la-waves-ladder__rung-2 { animation: none !important; } }
`

export function WavesLadderIcon({ size = 24, animate, className, ...props }: WavesLadderIconProps) {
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
      className={`la-waves-ladder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M19 5a2 2 0 0 0-2 2v11" />
      <path d="M9 5a2 2 0 0 0-2 2v11" />
      <path className="la-waves-ladder__rung-1" d="M7 13h10" />
      <path className="la-waves-ladder__rung-2" d="M7 9h10" />
      <path className="la-waves-ladder__wave" d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-waves-ladder__fx-run" pathLength={3} d="M-8 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default WavesLadderIcon
