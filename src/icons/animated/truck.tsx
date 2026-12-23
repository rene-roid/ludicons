import type { SVGProps } from 'react'

export interface TruckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Emergency stop: a crate rides at the back of the box; the truck brakes hard, its rear wheel leaves the road
// and the crate slides forward and bangs into the front wall; then it drops back level.
const css = `
.la-truck__body { transform-box: view-box; transform-origin: 17px 20px; }
.la-truck__fx-crate { opacity: 0; }
.la-truck:hover .la-truck__body, .la-truck.la-on .la-truck__body { animation: la-truck-brake 1.15s both; }
.la-truck:hover .la-truck__fx-crate, .la-truck.la-on .la-truck__fx-crate { animation: la-truck-shift 1.15s both; }
@keyframes la-truck-brake {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: translateX(-.6px) rotate(9deg); animation-timing-function: linear; }
  50% { transform: translateX(-.6px) rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-truck-shift {
  0% { opacity: 0; transform: none; }
  6%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38%, 80% { opacity: 1; transform: translateX(3.6px); }
  90%, 100% { opacity: 0; transform: translateX(3.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-truck .la-truck__body, .la-truck .la-truck__fx-crate { animation: none !important; } }
`

export function TruckIcon({ size = 24, animate, className, ...props }: TruckIconProps) {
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
      className={`la-truck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-truck__body">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="7" cy="18" r="2" />
        {/* the load: a crate that slides forward in the box under braking */}
        <rect className="la-truck__fx-crate" x="4.4" y="8.8" width="5" height="5" rx=".6" fill="currentColor" stroke="none" />
      </g>
      <circle cx="17" cy="18" r="2" />
    </svg>
  )
}

export default TruckIcon
