import { type SVGProps, useId } from 'react'

export interface FlagOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flag removed: the slash pulls out, the flag closes up and turns solid from the pole outward; then the slash
// strikes through it and it drops to an empty, cut outline at once.
const css = `
.la-flag-off .la-flag-off__fx-whole { opacity: 0; }
.la-flag-off:hover .la-flag-off__cut, .la-flag-off.la-on .la-flag-off__cut { animation: la-flag-off-cut 0.9s both; }
.la-flag-off:hover .la-flag-off__fx-whole, .la-flag-off.la-on .la-flag-off__fx-whole { animation: la-flag-off-whole 0.9s both; }
.la-flag-off:hover .la-flag-off__fx-whole-ink, .la-flag-off.la-on .la-flag-off__fx-whole-ink { animation: la-flag-off-ink 0.9s both; }
.la-flag-off:hover .la-flag-off__slash, .la-flag-off.la-on .la-flag-off__slash { animation: la-flag-off-slash 0.9s both; }
.la-flag-off:hover .la-flag-off__swell, .la-flag-off.la-on .la-flag-off__swell { animation: la-flag-off-swell 0.9s both; }
@keyframes la-flag-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.22% { opacity: 0; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 1; }
}
@keyframes la-flag-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.22% { opacity: 1; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; }
}
@keyframes la-flag-off-ink {
  0%, 14.44% { transform: translate(-18px, 0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  41.11%, 100% { transform: none; }
}
@keyframes la-flag-off-slash {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.89% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  19% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  61.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  73.33%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-flag-off-swell {
  0%, 61.11% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  73.33%, 82.22% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-flag-off .la-flag-off__cut, .la-flag-off .la-flag-off__fx-whole, .la-flag-off .la-flag-off__fx-whole-ink, .la-flag-off .la-flag-off__slash, .la-flag-off .la-flag-off__swell { animation: none !important; } }
`

export function FlagOffIcon({ size = 24, animate, className, ...props }: FlagOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clothId = `la-flag-off-cloth-${uid}`
  const gapId = `la-flag-off-gap-${uid}`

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
      className={`la-flag-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clothId}>
          <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-flag-off__slash" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-flag-off__cut">
        <path d="M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        <path d="M4 22V4" />
        <path d="M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347" />
      </g>
      <g className="la-flag-off__fx-whole" mask={`url(#${gapId})`}>
        <path className="la-flag-off__fx-whole-in" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        <g clipPath={`url(#${clothId})`}>
          <path className="la-flag-off__fx-whole-ink" fill="currentColor" stroke="none" d="M3 0h18v18H3z" />
        </g>
      </g>
      <g className="la-flag-off__swell">
        <path className="la-flag-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default FlagOffIcon
