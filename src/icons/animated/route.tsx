import { type SVGProps, useId } from 'react'

export interface RouteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trip is made: a car, seen from above, pulls out of the start, follows the road round both bends and slows down into the
// destination, which turns into a parking sign: arrived.
// The car steers itself with offset-path; a mask that rides with it keeps the road and the circles clear of it.
const css = `
.la-route .la-route__fx-car, .la-route .la-route__fx-gap { offset-path: path('M6 5H17.5A3.5 3.5 0 0 1 17.5 12H6.5A3.5 3.5 0 0 0 6.5 19H18'); offset-rotate: auto; transform-box: view-box; transform-origin: 0 0; }
.la-route .la-route__fx-car, .la-route .la-route__fx-gap, .la-route .la-route__fx-sign { opacity: 0; }
.la-route:hover .la-route__fx-car, .la-route.la-on .la-route__fx-car { animation: la-route-drive 1.25s both; }
.la-route:hover .la-route__fx-gap, .la-route.la-on .la-route__fx-gap { animation: la-route-drive 1.25s both; }
.la-route:hover .la-route__end, .la-route.la-on .la-route__end { animation: la-route-gone 1.25s both; }
.la-route:hover .la-route__fx-sign, .la-route.la-on .la-route__fx-sign { animation: la-route-sign 1.25s both; }
@keyframes la-route-drive {
  0% { opacity: 0; offset-distance: 0px; transform: scale(.4); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; offset-distance: 0px; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.4% { opacity: 1; offset-distance: 0px; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .7); }
  27.2% { opacity: 1; offset-distance: 14px; transform: none; animation-timing-function: linear; }
  51.2% { opacity: 1; offset-distance: 42px; transform: none; animation-timing-function: cubic-bezier(.25, .5, .5, 1); }
  67.2% { opacity: 1; offset-distance: 55px; transform: none; animation-timing-function: steps(1, end); }
  67.28%, 100% { opacity: 0; offset-distance: 56px; transform: none; }
}
@keyframes la-route-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  67.2% { opacity: 0; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 1; }
}
@keyframes la-route-sign {
  0% { opacity: 0; r: 4px; animation-timing-function: steps(1, end); }
  67.2% { opacity: 1; r: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.4% { opacity: 1; r: 4.9px; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; r: 4.9px; }
}
@media (prefers-reduced-motion: reduce) { .la-route .la-route__fx-car, .la-route .la-route__fx-gap, .la-route .la-route__end, .la-route .la-route__fx-sign { animation: none !important; } }
`

export function RouteIcon({ size = 24, animate, className, ...props }: RouteIconProps) {
  const id = `la-route-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-route${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-road`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-route__fx-gap" fill="#000" stroke="#000" strokeWidth={2.2} d="M-1.7-2.4H1.5A2 2 0 0 1 3.5-.4V.4A2 2 0 0 1 1.5 2.4H-1.7A1.6 1.6 0 0 1-3.3.8V-.8A1.6 1.6 0 0 1-1.7-2.4z" />
        </mask>
        <mask id={`${id}-p`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path stroke="#000" strokeWidth={1.7} d="M16.9 21.7v-5.3h1.5a1.6 1.6 0 0 1 0 3.2h-1.5" />
        </mask>
      </defs>
      <g mask={`url(#${id}-road)`}>
        <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" />
        <circle className="la-route__end" cx="18" cy="19" r="3" />
        <circle cx="6" cy="5" r="3" />
      </g>
      <path className="la-route__fx-car" d="M-1.7-2.4H1.5A2 2 0 0 1 3.5-.4V.4A2 2 0 0 1 1.5 2.4H-1.7A1.6 1.6 0 0 1-3.3.8V-.8A1.6 1.6 0 0 1-1.7-2.4zM.3-1.5V1.5L1.7 1.1Q2-.0 1.7-1.1zM-2.2-1.1V1.1L-1.3 1.4V-1.4z" fill="currentColor" fillRule="evenodd" stroke="none" />
      <g mask={`url(#${id}-p)`}>
        <circle className="la-route__fx-sign" cx="18" cy="19" r="4.9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default RouteIcon
