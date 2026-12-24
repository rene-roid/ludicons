import { type SVGProps, useId } from 'react'

export interface HandFistIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Raised: the fist is pulled down and back, then thrust up to its full size, solid, the fingers and the thumb in
// white lines; it is held up for a beat and the ink sinks away.
const css = `
.la-hand-fist .la-hand-fist__fist { transform-box: view-box; transform-origin: 12px 22px; }
.la-hand-fist .la-hand-fist__fx-solid { opacity: 0; }
.la-hand-fist:hover .la-hand-fist__fist, .la-hand-fist.la-on .la-hand-fist__fist { animation: la-hand-fist-raise 0.95s both; }
.la-hand-fist:hover .la-hand-fist__line, .la-hand-fist.la-on .la-hand-fist__line { animation: la-hand-fist-line 0.95s both; }
.la-hand-fist:hover .la-hand-fist__fx-solid, .la-hand-fist.la-on .la-hand-fist__fx-solid { animation: la-hand-fist-solid 0.95s both; }
.la-hand-fist:hover .la-hand-fist__edge, .la-hand-fist.la-on .la-hand-fist__edge { animation: la-hand-fist-edge 0.95s both; }
@keyframes la-hand-fist-raise {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  20%, 24.21% { transform: scale(.72); animation-timing-function: cubic-bezier(.3, .7, .2, 1); }
  46.32%, 100% { transform: none; }
}
@keyframes la-hand-fist-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  69.47%, 100% { opacity: 1; }
}
@keyframes la-hand-fist-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; }
}
@keyframes la-hand-fist-edge {
  0%, 69.47% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84% { transform: translate(0px, 23px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-fist .la-hand-fist__fist, .la-hand-fist .la-hand-fist__line, .la-hand-fist .la-hand-fist__fx-solid, .la-hand-fist .la-hand-fist__edge { animation: none !important; } }
`

export function HandFistIcon({ size = 24, animate, className, ...props }: HandFistIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-hand-fist-ink-${uid}`
  const artId = `la-hand-fist-art-${uid}`
  const cutId = `la-hand-fist-cut-${uid}`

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
      className={`la-hand-fist${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={inkId}>
          <path className="la-hand-fist__edge" d="M0 0h24v24H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={artId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-hand-fist__fx-solid" d="M0 0h24v24H0z" fill="#000" stroke="none" clipPath={`url(#${inkId})`} />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879L6 9M9 2.8V7M13 2.8v4.468M13.888 9.662A2 2 0 0 0 17 8V4.4M17 9a2 2 0 0 0 3 1.7" stroke="#000" strokeWidth={1.5} />
        </mask>
      </defs>
      <g className="la-hand-fist__fist">
        <g className="la-hand-fist__line" mask={`url(#${artId})`}>
          <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0" />
          <path d="M13.888 9.662A2 2 0 0 0 17 8V5a2 2 0 1 0-4 0" />
          <path d="M9 5a2 2 0 1 0-4 0v5" />
          <path d="M9 7V4a2 2 0 1 1 4 0v3.268" />
        </g>
        <g clipPath={`url(#${inkId})`}>
          <path className="la-hand-fist__fx-solid" mask={`url(#${cutId})`} fill="currentColor" d="M5 10V5a2 2 0 0 1 4 0V4a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v7a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8 4.83 4.83 0 0 1 1.414-3.414z" />
        </g>
      </g>
    </svg>
  )
}

export default HandFistIcon
