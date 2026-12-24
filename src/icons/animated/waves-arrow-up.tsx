import { type SVGProps } from 'react'

export interface WavesArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// High water: the arrow draws back and rises, and the water rolls on and comes up under it before both settle.
// Lucide's line is hidden meanwhile and a longer copy runs through the same window.
const css = `
.la-waves-arrow-up .la-waves-arrow-up__fx-run-1, .la-waves-arrow-up .la-waves-arrow-up__fx-run-2 { opacity: 0; }
.la-waves-arrow-up:hover .la-waves-arrow-up__arrow, .la-waves-arrow-up.la-on .la-waves-arrow-up__arrow { animation: la-waves-arrow-up-arrow 1s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__water, .la-waves-arrow-up.la-on .la-waves-arrow-up__water { animation: la-waves-arrow-up-water 1s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__waves, .la-waves-arrow-up.la-on .la-waves-arrow-up__waves { animation: la-waves-arrow-up-waves 1s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__fx-run-1, .la-waves-arrow-up.la-on .la-waves-arrow-up__fx-run-1, .la-waves-arrow-up:hover .la-waves-arrow-up__fx-run-2, .la-waves-arrow-up.la-on .la-waves-arrow-up__fx-run-2 { animation: la-waves-arrow-up-fx-run-1 1s both; }
@keyframes la-waves-arrow-up-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { transform: translateY(2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47%, 54% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-waves-arrow-up-water {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54%, 60% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-waves-arrow-up-waves {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 1; }
}
@keyframes la-waves-arrow-up-fx-run-1 {
  0% { opacity: 0; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: steps(1, end); }
  0.1%, 0.2% { opacity: 1; transform: none; stroke-dasharray: 2.01 9; stroke-dashoffset: -1.005; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: translateX(10px); stroke-dasharray: 2.01 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.4%, 100% { opacity: 0; transform: translateX(10px); stroke-dasharray: 2.01 9; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-arrow-up .la-waves-arrow-up__arrow, .la-waves-arrow-up .la-waves-arrow-up__water, .la-waves-arrow-up .la-waves-arrow-up__waves, .la-waves-arrow-up .la-waves-arrow-up__fx-run-1, .la-waves-arrow-up .la-waves-arrow-up__fx-run-2 { animation: none !important; } }
`

export function WavesArrowUpIcon({ size = 24, animate, className, ...props }: WavesArrowUpIconProps) {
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
      className={`la-waves-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-waves-arrow-up__arrow">
        <path d="M12 3v6" />
        <path d="m9 6 3-3 3 3" />
      </g>
      <g className="la-waves-arrow-up__water">
        <g className="la-waves-arrow-up__waves">
          <path d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        </g>
        <path className="la-waves-arrow-up__fx-run-1" pathLength={3} d="M-8 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path className="la-waves-arrow-up__fx-run-2" pathLength={3} d="M-8 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </g>
    </svg>
  )
}

export default WavesArrowUpIcon
