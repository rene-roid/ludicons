import { type SVGProps, useId } from 'react'

export interface VanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A delivery, as in truck: a parcel is slid into the back of the van, which sinks a little under it; the road runs by
// under the wheels, and the parcel is slid out again at the door.
const css = `
.la-van .la-van__fx-parcel, .la-van .la-van__fx-road { opacity: 0; }
.la-van:hover .la-van__body, .la-van.la-on .la-van__body { animation: la-van-body 1.1s both; }
.la-van:hover .la-van__fx-parcel, .la-van.la-on .la-van__fx-parcel { animation: la-van-fx-parcel 1.1s both; }
.la-van:hover .la-van__fx-road, .la-van.la-on .la-van__fx-road { animation: la-van-fx-road 1.1s both; }
@keyframes la-van-body {
  0%, 13.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27%, 69.09% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { transform: none; }
}
@keyframes la-van-fx-parcel {
  0% { opacity: 0; transform: translate(-12px, 0px); animation-timing-function: steps(1, end); }
  2.73% { opacity: 1; transform: translate(-12px, 0px); animation-timing-function: cubic-bezier(.2, .6, .2, 1); }
  30%, 67.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90.91% { opacity: 1; transform: translate(-12px, 0px); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: translate(-12px, 0px); }
}
@keyframes la-van-fx-road {
  0% { opacity: 0; stroke-dashoffset: 16; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.45, .1, .6, .9); }
  78.18% { opacity: 1; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  78.27%, 100% { opacity: 0; stroke-dashoffset: -19; }
}
@media (prefers-reduced-motion: reduce) { .la-van .la-van__body, .la-van .la-van__fx-parcel, .la-van .la-van__fx-road { animation: none !important; } }
`

export function VanIcon({ size = 24, animate, className, ...props }: VanIconProps) {
  const id = `la-van-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-van${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-hold`}>
          <path d="M2 6h11v12H2z" />
        </clipPath>
      </defs>
      <g className="la-van__body">
        <g clipPath={`url(#${id}-hold)`}>
          <path className="la-van__fx-parcel" fill="currentColor" stroke="none" d="M5.3 8.2h1.5v2.4h1.4V8.2h1.5a.8.8 0 0 1 .8.8v4.8a.8.8 0 0 1-.8.8H5.3a.8.8 0 0 1-.8-.8V9a.8.8 0 0 1 .8-.8z" />
        </g>
        <path d="M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3" />
        <path d="M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2" />
        <path d="M9 18h5" />
      </g>
      <circle cx="16" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      <path className="la-van__fx-road" pathLength={18} strokeDasharray="2.5 3.5 2.5 3.5 2.5 100" d="M21 23H3" />
    </svg>
  )
}

export default VanIcon
