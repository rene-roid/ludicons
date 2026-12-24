import { type SVGProps, useId } from 'react'

export interface FlagOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flag removed: the slash pulls out, the flag closes up and turns solid from the pole outward; then the slash is
// drawn through it again and the ink runs out through the free edge. The gap beside the slash is cut by a mask that
// runs with it.
const css = `
.la-flag-off .la-flag-off__fx-whole, .la-flag-off .la-flag-off__fx-ink { opacity: 0; }
.la-flag-off:hover .la-flag-off__cut, .la-flag-off.la-on .la-flag-off__cut { animation: la-flag-off-cut 1.05s both; }
.la-flag-off:hover .la-flag-off__fx-whole, .la-flag-off.la-on .la-flag-off__fx-whole { animation: la-flag-off-whole 1.05s both; }
.la-flag-off:hover .la-flag-off__slash, .la-flag-off.la-on .la-flag-off__slash { animation: la-flag-off-slash 1.05s both; }
.la-flag-off:hover .la-flag-off__fx-ink, .la-flag-off.la-on .la-flag-off__fx-ink { animation: la-flag-off-ink 1.05s both; }
@keyframes la-flag-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.24% { opacity: 0; animation-timing-function: steps(1, end); }
  47.62%, 100% { opacity: 1; }
}
@keyframes la-flag-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-flag-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  17.24% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .6, 1); }
  61.9%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-flag-off-ink {
  0% { opacity: 0; transform: translateX(-18px); animation-timing-function: steps(1, end); }
  11.43% { opacity: 1; transform: translateX(-18px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  35.24%, 62.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  91.43% { opacity: 1; transform: translateX(18px); animation-timing-function: steps(1, end); }
  91.62%, 100% { opacity: 0; transform: translateX(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-flag-off .la-flag-off__cut, .la-flag-off .la-flag-off__fx-whole, .la-flag-off .la-flag-off__slash, .la-flag-off .la-flag-off__fx-ink { animation: none !important; } }
`

export function FlagOffIcon({ size = 24, animate, className, ...props }: FlagOffIconProps) {
  const id = `la-flag-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-cloth`}>
          <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        </clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-flag-off__slash" pathLength={1} stroke="#000" strokeWidth={5} d="m3.77 .23 20 20" />
        </mask>
      </defs>
      <g className="la-flag-off__cut">
        <path d="M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        <path d="M4 22V4" />
        <path d="M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <path className="la-flag-off__fx-whole" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        <g clipPath={`url(#${id}-cloth)`}>
          <path className="la-flag-off__fx-ink" fill="currentColor" stroke="none" d="M3 0h18v18H3z" />
        </g>
      </g>
      <path className="la-flag-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default FlagOffIcon
