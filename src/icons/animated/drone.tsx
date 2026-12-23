import { type SVGProps, useId } from 'react'

export interface DroneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flat spin: the four rotors go solid as their propellers whirl up to speed, the drone winds up a little one way and
// then whips a full turn on the spot, settles, and the propellers run down.
const css = `
.la-drone .la-drone__fx-prop { opacity: 0; }
.la-drone .la-drone__craft { transform-box: view-box; transform-origin: 12px 12px; }
.la-drone .la-drone__fx-prop { transform-box: fill-box; transform-origin: center; }
.la-drone:hover .la-drone__craft, .la-drone.la-on .la-drone__craft { animation: la-drone-craft 1.15s both; }
.la-drone:hover .la-drone__fx-prop, .la-drone.la-on .la-drone__fx-prop { animation: la-drone-fx-prop-show 1.15s steps(1, end) both, la-drone-fx-prop 1.15s both; }
@keyframes la-drone-craft {
  0% { transform: none; }
  13.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7% { transform: rotate(-28deg) scale(.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.3% { transform: rotate(360deg) scale(.95); animation-timing-function: steps(1, end); }
  72.17% { transform: scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-drone-fx-prop-show {
  0% { opacity: 0; }
  2.61% { opacity: 1; }
  96.52% { opacity: 0; }
}
@keyframes la-drone-fx-prop {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  17.39% { transform: rotate(230deg); animation-timing-function: linear; }
  73.91% { transform: rotate(1330deg); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  96.52% { transform: rotate(1620deg); }
  100% { transform: rotate(1620deg); }
}
@media (prefers-reduced-motion: reduce) { .la-drone .la-drone__craft, .la-drone .la-drone__fx-prop { animation: none !important; } }
`

export function DroneIcon({ size = 24, animate, className, ...props }: DroneIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-drone-clear-${uid}`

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
      className={`la-drone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect x="10" y="8" width="4" height="8" rx="1" fill="black" stroke="black" strokeWidth={4} />
        </mask>
      </defs>
      <g className="la-drone__craft">
        <path d="M10 10 7 7" />
        <path d="m10 14-3 3" />
        <path d="m14 10 3-3" />
        <path d="m14 14 3 3" />
        <path d="M14.205 4.139a4 4 0 1 1 5.439 5.863" />
        <path d="M19.637 14a4 4 0 1 1-5.432 5.868" />
        <path d="M4.367 10a4 4 0 1 1 5.438-5.862" />
        <path d="M9.795 19.862a4 4 0 1 1-5.429-5.873" />
        <rect x="10" y="8" width="4" height="8" rx="1" />
        {/* the rotors at full speed, kept clear of the body */}
        <g mask={`url(#${clearId})`}>
        <path className="la-drone__fx-prop" fillRule="evenodd" fill="currentColor" stroke="none" transform="rotate(0 7 7)" d="M2.5 7a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM7 6.3c-2-1-2-2.9 0-3.4c2 .5 2 2.4 0 3.4zM7 7.7c-2 1-2 2.9 0 3.4c2-.5 2-2.4 0-3.4z" />
        <path className="la-drone__fx-prop" fillRule="evenodd" fill="currentColor" stroke="none" transform="rotate(90 17 7)" d="M12.5 7a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM17 6.3c-2-1-2-2.9 0-3.4c2 .5 2 2.4 0 3.4zM17 7.7c-2 1-2 2.9 0 3.4c2-.5 2-2.4 0-3.4z" />
        <path className="la-drone__fx-prop" fillRule="evenodd" fill="currentColor" stroke="none" transform="rotate(0 17 17)" d="M12.5 17a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM17 16.3c-2-1-2-2.9 0-3.4c2 .5 2 2.4 0 3.4zM17 17.7c-2 1-2 2.9 0 3.4c2-.5 2-2.4 0-3.4z" />
        <path className="la-drone__fx-prop" fillRule="evenodd" fill="currentColor" stroke="none" transform="rotate(90 7 17)" d="M2.5 17a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM7 16.3c-2-1-2-2.9 0-3.4c2 .5 2 2.4 0 3.4zM7 17.7c-2 1-2 2.9 0 3.4c2-.5 2-2.4 0-3.4z" />
        </g>
      </g>
    </svg>
  )
}

export default DroneIcon
