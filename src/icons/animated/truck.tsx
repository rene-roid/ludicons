import { useId } from 'react'
import type { SVGProps } from 'react'

export interface TruckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A delivery: a parcel is slid into the back of the truck, which sinks a little under it; the road runs by under the
// wheels, and the parcel is slid out again at the door.
const css = `
.la-truck .la-truck__fx-parcel { opacity: 0; transform: translate(-12px, 0px); }
.la-truck .la-truck__fx-road { opacity: 0; }
.la-truck:hover .la-truck__body, .la-truck.la-on .la-truck__body { animation: la-truck-body 1.1s both; }
.la-truck:hover .la-truck__fx-parcel, .la-truck.la-on .la-truck__fx-parcel { animation: la-truck-fx-parcel 1.1s both; }
.la-truck:hover .la-truck__fx-road, .la-truck.la-on .la-truck__fx-road { animation: la-truck-fx-road 1.1s both; }
@keyframes la-truck-body {
  0%, 13.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27%, 69.09% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { transform: none; }
}
@keyframes la-truck-fx-parcel {
  0%, 2.73% { opacity: 1; transform: translate(-12px, 0px); animation-timing-function: cubic-bezier(.2, .6, .2, 1); }
  30%, 67.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90.91%, 100% { opacity: 1; transform: translate(-12px, 0px); }
}
@keyframes la-truck-fx-road {
  0% { opacity: 0; stroke-dashoffset: 16; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.45, .1, .6, .9); }
  78.18% { opacity: 1; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  78.27% { opacity: 0; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dashoffset: -19; }
}
@media (prefers-reduced-motion: reduce) { .la-truck .la-truck__body, .la-truck .la-truck__fx-parcel, .la-truck .la-truck__fx-road { animation: none !important; } }
`

export function TruckIcon({ size = 24, animate, className, ...props }: TruckIconProps) {
  const id = `la-truck-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-hold`}>
          <path d="M2 4h12v14H2z" />
        </clipPath>
      </defs>
      <g className="la-truck__body">
        <g clipPath={`url(#${id}-hold)`}>
          <path className="la-truck__fx-parcel" fill="currentColor" stroke="none" d="M5.6 7h1.7v2.6h1.4V7h1.7a.8.8 0 0 1 .8.8v5.4a.8.8 0 0 1-.8.8H5.6a.8.8 0 0 1-.8-.8V7.8a.8.8 0 0 1 .8-.8z" />
        </g>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      </g>
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      <path className="la-truck__fx-road" pathLength={18} strokeDasharray="2.5 3.5 2.5 3.5 2.5 100" d="M21 23H3" />
    </svg>
  )
}

export default TruckIcon
