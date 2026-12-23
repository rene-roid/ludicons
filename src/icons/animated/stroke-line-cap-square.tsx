import { useId, type SVGProps } from 'react'

export interface StrokeLineCapSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The thick stroke is pulled back, runs out to the last point of its dashed path and pauses there; then the square cap
// shoots out past it.
const css = `
.la-stroke-line-cap-square .la-stroke-line-cap-square__fx-body, .la-stroke-line-cap-square .la-stroke-line-cap-square__fx-ends { opacity: 0; }
.la-stroke-line-cap-square:hover .la-stroke-line-cap-square__outline, .la-stroke-line-cap-square.la-on .la-stroke-line-cap-square__outline { animation: la-stroke-line-cap-square-hide 1s both; }
.la-stroke-line-cap-square:hover .la-stroke-line-cap-square__fx-ends, .la-stroke-line-cap-square.la-on .la-stroke-line-cap-square__fx-ends { animation: la-stroke-line-cap-square-show 1s both; }
.la-stroke-line-cap-square:hover .la-stroke-line-cap-square__fx-body, .la-stroke-line-cap-square.la-on .la-stroke-line-cap-square__fx-body { animation: la-stroke-line-cap-square-show 1s both, la-stroke-line-cap-square-run 1s both; }
@keyframes la-stroke-line-cap-square-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-stroke-line-cap-square-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stroke-line-cap-square-run {
  0% { width: 32px; rx: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  28%, 34% { width: 15px; rx: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54%, 66% { width: 24px; rx: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { width: 32px; rx: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-cap-square .la-stroke-line-cap-square__outline, .la-stroke-line-cap-square .la-stroke-line-cap-square__fx-ends, .la-stroke-line-cap-square .la-stroke-line-cap-square__fx-body { animation: none !important; } }
`

export function StrokeLineCapSquareIcon({ size = 24, animate, className, ...props }: StrokeLineCapSquareIconProps) {
  const id = `la-stroke-line-cap-square-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-stroke-line-cap-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <path className="la-stroke-line-cap-square__outline" d="M2 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2" />
      <path className="la-stroke-line-cap-square__fx-ends" d="M2 4h.01M2 20h.01" />
      <g clipPath={`url(#${id})`}>
        <rect className="la-stroke-line-cap-square__fx-body" x="-10" y="4" width="32" height="16" rx="2" />
      </g>
    </svg>
  )
}

export default StrokeLineCapSquareIcon
