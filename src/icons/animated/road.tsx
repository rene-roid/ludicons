import { useId, type SVGProps } from 'react'

export interface RoadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out for a drive: a car pulls in from behind you and holds its line while the lane markings rush under it, then it puts its foot down
// and shrinks away to the horizon.
const css = `
.la-road .la-road__fx-lane, .la-road .la-road__fx-car, .la-road .la-road__fx-gap { opacity: 0; }
.la-road .la-road__fx-car, .la-road .la-road__fx-gap { transform-box: view-box; transform-origin: 0px 0px; }
.la-road:hover .la-road__lane, .la-road.la-on .la-road__lane { animation: la-road-lane 1.3s steps(1, end) both; }
.la-road:hover .la-road__fx-lane, .la-road.la-on .la-road__fx-lane { animation: la-road-on 1.3s steps(1, end) both, la-road-run 1.3s both; }
.la-road:hover .la-road__fx-car, .la-road.la-on .la-road__fx-car, .la-road:hover .la-road__fx-gap, .la-road.la-on .la-road__fx-gap { animation: la-road-seen 1.3s steps(1, end) both, la-road-drive 1.3s both; }
@keyframes la-road-lane {
  0% { opacity: 1; }
  2.31% { opacity: 0; }
  94.62%, 100% { opacity: 1; }
}
@keyframes la-road-on {
  0% { opacity: 0; }
  2.31% { opacity: 1; }
  94.62%, 100% { opacity: 0; }
}
@keyframes la-road-run {
  0% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: steps(1, end); }
  2.31% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: linear; }
  18.26% { stroke-dasharray: 0 3.75 2 3.25 2.5 4.5 3.5 5.5 5 60; animation-timing-function: linear; }
  24.33% { stroke-dasharray: 0 6 2 4 3 5 4 6 6 60; animation-timing-function: steps(1, end); }
  24.35% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: linear; }
  29.15% { stroke-dasharray: 0 3.75 2 3.25 2.5 4.5 3.5 5.5 5 60; animation-timing-function: linear; }
  33.59% { stroke-dasharray: 0 6 2 4 3 5 4 6 6 60; animation-timing-function: steps(1, end); }
  33.61% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: linear; }
  38.08% { stroke-dasharray: 0 3.75 2 3.25 2.5 4.5 3.5 5.5 5 60; animation-timing-function: linear; }
  42.93% { stroke-dasharray: 0 6 2 4 3 5 4 6 6 60; animation-timing-function: steps(1, end); }
  42.95% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: linear; }
  48.56% { stroke-dasharray: 0 3.75 2 3.25 2.5 4.5 3.5 5.5 5 60; animation-timing-function: linear; }
  55.59% { stroke-dasharray: 0 6 2 4 3 5 4 6 6 60; animation-timing-function: steps(1, end); }
  55.6% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; animation-timing-function: linear; }
  65.58% { stroke-dasharray: 0 3.75 2 3.25 2.5 4.5 3.5 5.5 5 60; animation-timing-function: linear; }
  94.62% { stroke-dasharray: 0 6 2 4 3 5 4 6 6 60; animation-timing-function: steps(1, end); }
  94.64%, 100% { stroke-dasharray: 0 1.5 2 2.5 2 4 3 5 4 60; }
}
@keyframes la-road-seen {
  0% { opacity: 0; }
  3.08% { opacity: 1; }
  83.85%, 100% { opacity: 0; }
}
@keyframes la-road-drive {
  0%, 3.08% { transform: translate(12px, 28px) scale(1.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38% { transform: translate(12px, 14.4px) scale(1.4); animation-timing-function: ease-in-out; }
  46.15% { transform: translate(12px, 15px) scale(1.44); animation-timing-function: cubic-bezier(.5, .1, .5, 1); }
  83.85%, 100% { transform: translate(12px, 3.2px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-road .la-road__lane, .la-road .la-road__fx-lane, .la-road .la-road__fx-car, .la-road .la-road__fx-gap { animation: none !important; } }
`

export function RoadIcon({ size = 24, animate, className, ...props }: RoadIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const vergeId = `la-road-verge-${uid}`
  const underId = `la-road-under-${uid}`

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
      className={`la-road${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={vergeId}>
          <path d="M7 3h10l4.4 18H2.6z" />
        </clipPath>
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="-4" width="24" height="42">
          <rect x="0" y="-4" width="24" height="42" fill="#fff" stroke="none" />
          <path className="la-road__fx-gap" fill="#000" stroke="#000" strokeWidth={1.8} d="M-3.4 3.4V.2L-2-3.3H2L3.4.2V3.4z" />
        </mask>
      </defs>
      <g className="la-road__lane">
        <path d="M12 17v4" />
        <path d="M12 5V3" />
        <path d="M12 9v3" />
      </g>
      <g clipPath={`url(#${vergeId})`}>
        <path className="la-road__fx-lane" mask={`url(#${underId})`} d="M12-3v40" />
        <path className="la-road__fx-car" fill="currentColor" stroke="none" fillRule="evenodd" d="M-3.4 2.7V.6A1.4 1.4 0 0 1-2.7-.6L-2.1-2.5A1.2 1.2 0 0 1-1-3.3H1A1.2 1.2 0 0 1 2.1-2.5L2.7-.6A1.4 1.4 0 0 1 3.4.6V2.7A.7.7 0 0 1 2.7 3.4H2A.7.7 0 0 1 1.3 2.7V2.4H-1.3V2.7A.7.7 0 0 1-2 3.4H-2.7A.7.7 0 0 1-3.4 2.7zM-1.1-2.3-1.7-.6H1.7L1.1-2.3zM-2.6.6V1.5H-1.2V.6zM1.2.6V1.5H2.6V.6z" />
      </g>
      <path d="M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z" />
    </svg>
  )
}

export default RoadIcon
