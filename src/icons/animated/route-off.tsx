import { type SVGProps, useId } from 'react'

export interface RouteOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No way through: the slash is pulled back and the road closes up, winds in to the start, which fills up, and runs
// out again round both bends as in route; but the slash strikes across it and the gaps open up along it.
const css = `
.la-route-off .la-route-off__fx-start { transform: scale(0); transform-box: view-box; transform-origin: 18px 5px; }
.la-route-off .la-route-off__fx-road { opacity: 0; }
.la-route-off:hover .la-route-off__slash, .la-route-off.la-on .la-route-off__slash { animation: la-route-off-slash 1s both; }
.la-route-off:hover .la-route-off__fx-road, .la-route-off.la-on .la-route-off__fx-road { animation: la-route-off-fx-road 1s both; }
.la-route-off:hover .la-route-off__real, .la-route-off.la-on .la-route-off__real { animation: la-route-off-real 1s both; }
.la-route-off:hover .la-route-off__wind, .la-route-off.la-on .la-route-off__wind { animation: la-route-off-wind 1s both; }
.la-route-off:hover .la-route-off__fx-start, .la-route-off.la-on .la-route-off__fx-start { animation: la-route-off-fx-start 1s both; }
@keyframes la-route-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  14.2% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-route-off-fx-road {
  0% { opacity: 1; stroke-dasharray: 4.3 5.55 15.15 5.7 5 4.4 9.9 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 63% { opacity: 1; stroke-dasharray: 7.08 0 20.77 0 10.05 0 12.2 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; stroke-dasharray: 4.3 5.55 15.15 5.7 5 4.4 9.9 30; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; stroke-dasharray: 4.3 5.55 15.15 5.7 5 4.4 9.9 30; }
}
@keyframes la-route-off-real {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 1; }
}
@keyframes la-route-off-wind {
  0%, 9% { stroke-dasharray: 1.02 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 36% { stroke-dasharray: .002 2; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  66%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-route-off-fx-start {
  0%, 18% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33%, 37% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-route-off .la-route-off__slash, .la-route-off .la-route-off__fx-road, .la-route-off .la-route-off__real, .la-route-off .la-route-off__wind, .la-route-off .la-route-off__fx-start { animation: none !important; } }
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
        <mask id={`${id}-wound`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-route-off__wind" pathLength={1} stroke="#fff" strokeWidth={2.6} d="M15 5H6.5a3.5 3.5 0 0 0 0 7h11a3.5 3.5 0 0 1 0 7H9" />
        </mask>
      </defs>
      <circle cx="6" cy="19" r="3" />
      <path className="la-route-off__real" d="M9 19h8.5c.4 0 .9-.1 1.3-.2" />
      <path className="la-route-off__real" d="M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12" />
      <path className="la-route-off__real" d="M21 15.3a3.5 3.5 0 0 0-3.3-3.3" />
      <path className="la-route-off__real" d="M15 5h-4.3" />
      <g mask={`url(#${id}-wound)`}>
        <path className="la-route-off__fx-road" d="M15 5H6.5a3.5 3.5 0 0 0 0 7h11a3.5 3.5 0 0 1 0 7H9" />
      </g>
      <circle cx="18" cy="5" r="3" />
      <circle className="la-route-off__fx-start" cx="18" cy="5" r="3" fill="currentColor" stroke="none" />
      <path className="la-route-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default RouteOffIcon
