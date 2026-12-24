import { type SVGProps } from 'react'

export interface BaseballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pitched: the ball is wound back, then thrown, spinning once on its seams and growing smaller as it goes, and comes back
// to the hand at full size as the spin runs out.
const css = `
.la-baseball .la-baseball__ball, .la-baseball .la-baseball__spin { transform-box: view-box; transform-origin: 12px 12px;; }
.la-baseball:hover .la-baseball__ball, .la-baseball.la-on .la-baseball__ball { animation: la-baseball-throw 1.05s both; }
.la-baseball:hover .la-baseball__spin, .la-baseball.la-on .la-baseball__spin { animation: la-baseball-spin 1.05s both; }
@keyframes la-baseball-throw {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-baseball-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baseball .la-baseball__ball, .la-baseball .la-baseball__spin { animation: none !important; } }
`

export function BaseballIcon({ size = 24, animate, className, ...props }: BaseballIconProps) {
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
      className={`la-baseball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-baseball__ball">
        <circle cx="12" cy="12" r="10" />
        <g className="la-baseball__spin">
          <path d="M2 12A10 10 0 0 0 12 2" />
          <path d="M22 12a10 10 0 0 0-10 10" />
          <path d="m11.5 8.5-2-2" />
          <path d="m14.5 17.5-2-2" />
          <path d="m17.5 14.5-2-2" />
          <path d="m8.5 11.5-2-2" />
        </g>
      </g>
    </svg>
  )
}

export default BaseballIcon
