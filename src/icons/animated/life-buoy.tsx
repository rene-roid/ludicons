import { type SVGProps, useId } from 'react'

export interface LifeBuoyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Help at hand: the ring is thrown in with a clean half turn, its four straps spreading into the broad solid
// bands of a real life ring as it spins, and they draw in to lines again when it has come to rest.
const css = `
.la-life-buoy .la-life-buoy__fx-bands { opacity: 0; }
.la-life-buoy .la-life-buoy__ring { transform-box: view-box; transform-origin: center; }
.la-life-buoy:hover .la-life-buoy__ring, .la-life-buoy.la-on .la-life-buoy__ring { animation: la-life-buoy-turn 0.95s both; }
.la-life-buoy:hover .la-life-buoy__fx-bands, .la-life-buoy.la-on .la-life-buoy__fx-bands { animation: la-life-buoy-bands 0.95s both; }
@keyframes la-life-buoy-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.63% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  71.58% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  72.11%, 100% { transform: none; }
}
@keyframes la-life-buoy-bands {
  0% { opacity: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  1.05% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37%, 71.58% { opacity: 1; stroke-width: 5.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { opacity: 1; stroke-width: 2px; animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-life-buoy .la-life-buoy__ring, .la-life-buoy .la-life-buoy__fx-bands { animation: none !important; } }
`

export function LifeBuoyIcon({ size = 24, animate, className, ...props }: LifeBuoyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floatId = `la-life-buoy-float-${uid}`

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
      className={`la-life-buoy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floatId}>
          <path clipRule="evenodd" d="M2 12a10 10 0 0 1 20 0 10 10 0 0 1-20 0zM8 12a4 4 0 0 0 8 0 4 4 0 0 0-8 0z" />
        </clipPath>
      </defs>
      <g className="la-life-buoy__ring">
        <circle cx="12" cy="12" r="10" />
        <path d="m4.93 4.93 4.24 4.24" />
        <path d="m14.83 9.17 4.24-4.24" />
        <path d="m14.83 14.83 4.24 4.24" />
        <path d="m9.17 14.83-4.24 4.24" />
        <circle cx="12" cy="12" r="4" />
        <g clipPath={`url(#${floatId})`}>
          <path className="la-life-buoy__fx-bands" strokeLinecap="butt" d="m4 4 6 6M14 10l6-6M14 14l6 6M10 14l-6 6" />
        </g>
      </g>
    </svg>
  )
}

export default LifeBuoyIcon
