import { type SVGProps, useId } from 'react'

export interface TennisBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Topspin: the ball turns once round itself while its two felt sides colour in from the rim to the seam, and the
// colour draws back to the rim as it slows to a stop.
const css = `
.la-tennis-ball .la-tennis-ball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-tennis-ball .la-tennis-ball__fx-felt-one { transform-box: view-box; transform-origin: 4.6px 4.6px; transform: scale(0); }
.la-tennis-ball .la-tennis-ball__fx-felt-two { transform-box: view-box; transform-origin: 19.4px 19.4px; transform: scale(0); }
.la-tennis-ball:hover .la-tennis-ball__ball, .la-tennis-ball.la-on .la-tennis-ball__ball { animation: la-tennis-ball-ball 1s both; }
.la-tennis-ball:hover .la-tennis-ball__fx-felt-one, .la-tennis-ball.la-on .la-tennis-ball__fx-felt-one { animation: la-tennis-ball-fx-felt-one 1s both; }
.la-tennis-ball:hover .la-tennis-ball__fx-felt-two, .la-tennis-ball.la-on .la-tennis-ball__fx-felt-two { animation: la-tennis-ball-fx-felt-two 1s both; }
@keyframes la-tennis-ball-ball {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  92%, 98% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-tennis-ball-fx-felt-one {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 56% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: scale(0); }
}
@keyframes la-tennis-ball-fx-felt-two {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 56% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-tennis-ball .la-tennis-ball__ball, .la-tennis-ball .la-tennis-ball__fx-felt-one, .la-tennis-ball .la-tennis-ball__fx-felt-two { animation: none !important; } }
`

export function TennisBallIcon({ size = 24, animate, className, ...props }: TennisBallIconProps) {
  const id = `la-tennis-ball-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tennis-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sides`}>
          <path d="M2 12A10 10 0 0 0 12 2A10 10 0 0 0 2 12zM22 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12z" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-tennis-ball__ball">
        <g clipPath={`url(#${id}-sides)`} fill="currentColor" stroke="none">
          <circle className="la-tennis-ball__fx-felt-one" cx="4.6" cy="4.6" r="8" />
          <circle className="la-tennis-ball__fx-felt-two" cx="19.4" cy="19.4" r="8" />
        </g>
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
      </g>
    </svg>
  )
}

export default TennisBallIcon
