import { useId, type SVGProps } from 'react'

export interface BeachBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun on a fingertip: the ball turns half round and its middle stripe is coloured in from one end to the other as it goes,
// then runs clear again the same way.
const css = `
.la-beach-ball .la-beach-ball__spin { transform-box: view-box; transform-origin: 12px 12px;; }
.la-beach-ball .la-beach-ball__fx-stripe { opacity: 0; transform-box: view-box; transform-origin: 12px 12px;; }
.la-beach-ball:hover .la-beach-ball__spin, .la-beach-ball.la-on .la-beach-ball__spin { animation: la-beach-ball-spin 1.05s both; }
.la-beach-ball:hover .la-beach-ball__fx-stripe, .la-beach-ball.la-on .la-beach-ball__fx-stripe { animation: la-beach-ball-stripe 1.05s both; }
@keyframes la-beach-ball-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  94% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  94.1%, 100% { transform: none; }
}
@keyframes la-beach-ball-stripe {
  0% { opacity: 1; transform: rotate(45deg) translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 54% { opacity: 1; transform: rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: rotate(45deg) translateY(21px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: rotate(45deg) translateY(21px); }
}
@media (prefers-reduced-motion: reduce) { .la-beach-ball .la-beach-ball__spin, .la-beach-ball .la-beach-ball__fx-stripe { animation: none !important; } }
`

export function BeachBallIcon({ size = 24, animate, className, ...props }: BeachBallIconProps) {
  const id = `la-beach-ball-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-beach-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-panel`}>
          <path d="M19.07 4.93A10 4 135 0 0 4.93 19.07 10 4 135 0 0 19.07 4.93" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-beach-ball__spin">
        <path d="M19.07 4.93A10 4 135 0 0 4.93 19.07 10 4 135 0 0 19.07 4.93" />
        <g clipPath={`url(#${id}-panel)`}>
          <path className="la-beach-ball__fx-stripe" fill="currentColor" stroke="none" d="M6 1.5h12v21H6z" />
        </g>
      </g>
    </svg>
  )
}

export default BeachBallIcon
