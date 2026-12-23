import { useId, type SVGProps } from 'react'

export interface StrokeLineJoinRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The corner is pushed out until it is square; then it is rolled back into one smooth round arc.
const css = `
.la-stroke-line-join-round .la-stroke-line-join-round__fx-corner, .la-stroke-line-join-round .la-stroke-line-join-round__fx-ends { opacity: 0; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__outline, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__outline { animation: la-stroke-line-join-round-hide 1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-ends, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-ends { animation: la-stroke-line-join-round-show 1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-corner, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-corner { animation: la-stroke-line-join-round-show 1s both, la-stroke-line-join-round-roll 1s both; }
@keyframes la-stroke-line-join-round-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-stroke-line-join-round-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stroke-line-join-round-roll {
  0% { rx: 10px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 46% { rx: .5px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { rx: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-join-round .la-stroke-line-join-round__outline, .la-stroke-line-join-round .la-stroke-line-join-round__fx-ends, .la-stroke-line-join-round .la-stroke-line-join-round__fx-corner { animation: none !important; } }
`

export function StrokeLineJoinRoundIcon({ size = 24, animate, className, ...props }: StrokeLineJoinRoundIconProps) {
  const id = `la-stroke-line-join-round-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-stroke-line-join-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M3 0h21v21H3z" />
        </clipPath>
      </defs>
      <path d="M11 21v-2.002" />
      <path className="la-stroke-line-join-round__outline" d="M3 3h8a10 10 0 0 1 10 10v8" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <path className="la-stroke-line-join-round__fx-ends" d="M3 3h1M21 21v-1" />
      <g clipPath={`url(#${id})`}>
        <rect className="la-stroke-line-join-round__fx-corner" x="-19" y="3" width="40" height="40" rx="10" />
      </g>
    </svg>
  )
}

export default StrokeLineJoinRoundIcon
