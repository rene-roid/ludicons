import { useId, type SVGProps } from 'react'

export interface StrokeLineCapRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The thick stroke is pulled back, runs out to the last point of its dashed path and pauses there, cut flat; then the
// round cap swells out around that point.
const css = `
.la-stroke-line-cap-round .la-stroke-line-cap-round__fx-body, .la-stroke-line-cap-round .la-stroke-line-cap-round__fx-ends { opacity: 0; }
.la-stroke-line-cap-round:hover .la-stroke-line-cap-round__outline, .la-stroke-line-cap-round.la-on .la-stroke-line-cap-round__outline { animation: la-stroke-line-cap-round-hide 1s both; }
.la-stroke-line-cap-round:hover .la-stroke-line-cap-round__fx-ends, .la-stroke-line-cap-round.la-on .la-stroke-line-cap-round__fx-ends { animation: la-stroke-line-cap-round-show 1s both; }
.la-stroke-line-cap-round:hover .la-stroke-line-cap-round__fx-body, .la-stroke-line-cap-round.la-on .la-stroke-line-cap-round__fx-body { animation: la-stroke-line-cap-round-show 1s both, la-stroke-line-cap-round-run 1s both; }
@keyframes la-stroke-line-cap-round-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-stroke-line-cap-round-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stroke-line-cap-round-run {
  0% { width: 32px; rx: 8px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  28%, 34% { width: 15px; rx: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54%, 66% { width: 24px; rx: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { width: 32px; rx: 8px; }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-cap-round .la-stroke-line-cap-round__outline, .la-stroke-line-cap-round .la-stroke-line-cap-round__fx-ends, .la-stroke-line-cap-round .la-stroke-line-cap-round__fx-body { animation: none !important; } }
`

export function StrokeLineCapRoundIcon({ size = 24, animate, className, ...props }: StrokeLineCapRoundIconProps) {
  const id = `la-stroke-line-cap-round-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-stroke-line-cap-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M2 0h22v24H2z" />
        </clipPath>
      </defs>
      <path d="M13.99 12H14" />
      <path d="M2 12h2" />
      <path d="M8 12h2" />
      <path className="la-stroke-line-cap-round__outline" d="M2 4h12a8 8 0 0 1 0 16H2" />
      <path className="la-stroke-line-cap-round__fx-ends" d="M2 4h.01M2 20h.01" />
      <g clipPath={`url(#${id})`}>
        <rect className="la-stroke-line-cap-round__fx-body" x="-10" y="4" width="32" height="16" rx="8" />
      </g>
    </svg>
  )
}

export default StrokeLineCapRoundIcon
