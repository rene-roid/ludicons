import { type SVGProps, useId } from 'react'

export interface TennisBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Match point: the ball flies off to the net, clips the tape, pops straight up and hangs there while everybody holds
// their breath; it lands on the tape again, tips over on this side and bounces back to you.
const css = `
.la-tennis-ball .la-tennis-ball__ball, .la-tennis-ball .la-tennis-ball__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-tennis-ball .la-tennis-ball__fx-net { opacity: 0; }
.la-tennis-ball:hover .la-tennis-ball__ball, .la-tennis-ball.la-on .la-tennis-ball__ball { animation: la-tennis-ball-ball 1.2s both; }
.la-tennis-ball:hover .la-tennis-ball__hole, .la-tennis-ball.la-on .la-tennis-ball__hole { animation: la-tennis-ball-ball 1.2s both; }
.la-tennis-ball:hover .la-tennis-ball__fx-net, .la-tennis-ball.la-on .la-tennis-ball__fx-net { animation: la-tennis-ball-fx-net 1.2s both; }
@keyframes la-tennis-ball-ball {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { transform: translateY(-6px) scale(.36); stroke-width: 3.6px; animation-timing-function: ease-in; }
  27.5% { transform: translateY(-3.9px) scale(.34); stroke-width: 3.6px; animation-timing-function: ease-out; }
  43.33% { transform: translateY(-7.4px) scale(.34) rotate(60deg); stroke-width: 3.6px; animation-timing-function: ease-in; }
  56.67% { transform: translateY(-3.9px) scale(.34) rotate(90deg); stroke-width: 3.6px; animation-timing-function: ease-out; }
  61.67% { transform: translate(1px, -5px) scale(.35) rotate(120deg); stroke-width: 3.6px; animation-timing-function: ease-in; }
  74.17% { transform: translate(1.6px, 6px) scale(.44) rotate(200deg); stroke-width: 3.2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17% { transform: rotate(360deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.25%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-tennis-ball-fx-net {
  0% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 27.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 56.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 73.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.83% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  85.92%, 100% { opacity: 0; transform: translateY(11px); }
}
@media (prefers-reduced-motion: reduce) { .la-tennis-ball .la-tennis-ball__ball, .la-tennis-ball .la-tennis-ball__hole, .la-tennis-ball .la-tennis-ball__fx-net { animation: none !important; } }
`

export function TennisBallIcon({ size = 24, animate, className, ...props }: TennisBallIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-tennis-ball-behind-${uid}`
  const courtId = `la-tennis-ball-court-${uid}`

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
        <clipPath id={courtId}>
          <path d="M0 0h24v23H0z" />
        </clipPath>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-tennis-ball__hole" cx="12" cy="12" r="11" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g clipPath={`url(#${courtId})`}>
          <g className="la-tennis-ball__fx-net">
            <path className="la-tennis-ball__fx-net-tape" d="M2 22V12.6h20V22" />
            <path className="la-tennis-ball__fx-net-mesh" strokeWidth={1.1} d="M6 13v9M10 13v9M14 13v9M18 13v9M2 16h20M2 19.2h20" />
          </g>
        </g>
      </g>
      <g className="la-tennis-ball__ball">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
      </g>
    </svg>
  )
}

export default TennisBallIcon
