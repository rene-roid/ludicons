import { type SVGProps, useId } from 'react'

export interface RouteOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Road closed: the slash pulls out and the road is whole again, and the car from route sets off and takes the first bend; then
// the slash strikes right in front of it, cuts the road in two and the car brakes hard. It is stuck there, and the trip is off.
// The whole road is an __fx- stand-in that the slash cuts by mask; another mask keeps the road clear of the car.
const css = `
.la-route-off .la-route-off__fx-car, .la-route-off .la-route-off__fx-gap { offset-path: path('M6 19H17.5A3.5 3.5 0 0 0 17.5 12H6.5A3.5 3.5 0 0 1 6.5 5H18'); offset-rotate: auto; transform-box: view-box; transform-origin: 0 0; }
.la-route-off .la-route-off__fx-car, .la-route-off .la-route-off__fx-gap, .la-route-off .la-route-off__fx-whole { opacity: 0; }
.la-route-off:hover .la-route-off__fx-car, .la-route-off.la-on .la-route-off__fx-car { animation: la-route-off-drive 1.05s both; }
.la-route-off:hover .la-route-off__fx-gap, .la-route-off.la-on .la-route-off__fx-gap { animation: la-route-off-drive 1.05s both; }
.la-route-off:hover .la-route-off__slash, .la-route-off.la-on .la-route-off__slash { animation: la-route-off-slash 1.05s both; }
.la-route-off:hover .la-route-off__halo, .la-route-off.la-on .la-route-off__halo { animation: la-route-off-slash 1.05s both; }
.la-route-off:hover .la-route-off__jolt, .la-route-off.la-on .la-route-off__jolt { animation: la-route-off-jolt 1.05s both; }
.la-route-off:hover .la-route-off__parts, .la-route-off.la-on .la-route-off__parts { animation: la-route-off-gone 1.05s both; }
.la-route-off:hover .la-route-off__fx-whole, .la-route-off.la-on .la-route-off__fx-whole { animation: la-route-off-whole 1.05s both; }
@keyframes la-route-off-drive {
  0% { opacity: 0; offset-distance: 0px; transform: scale(.4); animation-timing-function: steps(1, end); }
  10.48% { opacity: 1; offset-distance: 0px; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; offset-distance: 0px; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .7); }
  38.1% { opacity: 1; offset-distance: 9px; transform: none; animation-timing-function: linear; }
  51.9% { opacity: 1; offset-distance: 20px; transform: none; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  57.14%, 75.24% { opacity: 1; offset-distance: 20.4px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; offset-distance: 20.4px; transform: scale(.1); animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; offset-distance: 20.4px; transform: scale(.1); }
}
@keyframes la-route-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.43% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  11.52% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  47.62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.81%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-route-off-jolt {
  0%, 53.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.1% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.19%, 100% { transform: none; }
}
@keyframes la-route-off-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.14% { opacity: 0; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 1; }
}
@keyframes la-route-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.14% { opacity: 1; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-route-off .la-route-off__fx-car, .la-route-off .la-route-off__fx-gap, .la-route-off .la-route-off__slash, .la-route-off .la-route-off__halo, .la-route-off .la-route-off__jolt, .la-route-off .la-route-off__parts, .la-route-off .la-route-off__fx-whole { animation: none !important; } }
`

export function RouteOffIcon({ size = 24, animate, className, ...props }: RouteOffIconProps) {
  const id = `la-route-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-route-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-car`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-route-off__fx-gap" fill="#000" stroke="#000" strokeWidth={2.2} d="M-1.7-2.4H1.5A2 2 0 0 1 3.5-.4V.4A2 2 0 0 1 1.5 2.4H-1.7A1.6 1.6 0 0 1-3.3.8V-.8A1.6 1.6 0 0 1-1.7-2.4z" />
        </mask>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-route-off__halo" pathLength={1} stroke="#000" strokeWidth={5} strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-route-off__jolt">
        <g mask={`url(#${id}-car)`}>
          <circle cx="6" cy="19" r="3" />
          <g className="la-route-off__parts">
            <path d="M9 19h8.5c.4 0 .9-.1 1.3-.2" />
            <path d="M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12" />
            <path d="M21 15.3a3.5 3.5 0 0 0-3.3-3.3" />
            <path d="M15 5h-4.3" />
          </g>
          <g mask={`url(#${id}-cut)`}>
            <path className="la-route-off__fx-whole" d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
          </g>
          <circle cx="18" cy="5" r="3" />
        </g>
        <path className="la-route-off__fx-car" d="M-1.7-2.4H1.5A2 2 0 0 1 3.5-.4V.4A2 2 0 0 1 1.5 2.4H-1.7A1.6 1.6 0 0 1-3.3.8V-.8A1.6 1.6 0 0 1-1.7-2.4zM.3-1.5V1.5L1.7 1.1Q2-.0 1.7-1.1zM-2.2-1.1V1.1L-1.3 1.4V-1.4z" fill="currentColor" fillRule="evenodd" stroke="none" />
        <path className="la-route-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default RouteOffIcon
