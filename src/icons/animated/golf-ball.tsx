import { type SVGProps, useId } from 'react'

export interface GolfBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolling: the dimples travel up over the ball and out of sight while the next ones come round from below and slow
// down until they lie where the first ones were.
const css = `
.la-golf-ball .la-golf-ball__fx-more { opacity: 0; }
.la-golf-ball:hover .la-golf-ball__roll, .la-golf-ball.la-on .la-golf-ball__roll { animation: la-golf-ball-roll 0.9s both; }
.la-golf-ball:hover .la-golf-ball__fx-more, .la-golf-ball.la-on .la-golf-ball__fx-more { animation: la-golf-ball-more 0.9s both; }
@keyframes la-golf-ball-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96% { transform: translate(-11px, -11px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@keyframes la-golf-ball-more {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-golf-ball .la-golf-ball__roll, .la-golf-ball .la-golf-ball__fx-more { animation: none !important; } }
`

export function GolfBallIcon({ size = 24, animate, className, ...props }: GolfBallIconProps) {
  const id = `la-golf-ball-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-golf-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ball`}><circle cx="12" cy="12" r="9.6" /></clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g clipPath={`url(#${id}-ball)`}>
        <g className="la-golf-ball__roll">
          <path d="M10 16h.01" />
          <path d="M13 13h.01" />
          <path d="M14 17h.01" />
          <path d="M16 10h.01" />
          <path d="M17 14h.01" />
          <path className="la-golf-ball__fx-more" d="M21 27h.01M24 24h.01M25 28h.01M27 21h.01M28 25h.01" />
        </g>
      </g>
    </svg>
  )
}

export default GolfBallIcon
