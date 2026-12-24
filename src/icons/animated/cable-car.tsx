import { type SVGProps, useId } from 'react'

export interface CableCarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The view pulls back: the cabin is seen small on its wire with the mountains rising under it, it glides all the
// way up over the peaks, and at the top station the view closes in on it again.
const css = `
.la-cable-car .la-cable-car__fx-peaks { opacity: 0; }
.la-cable-car .la-cable-car__cabin { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-cable-car:hover .la-cable-car__cabin, .la-cable-car.la-on .la-cable-car__cabin { animation: la-cable-car-cabin 1.3s both; }
.la-cable-car:hover .la-cable-car__fx-peaks, .la-cable-car.la-on .la-cable-car__fx-peaks { animation: la-cable-car-peaks 1.3s both; }
@keyframes la-cable-car-cabin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 24.62% { transform: translate(-6.5px, 1.625px) scale(.42); stroke-width: 3.9px; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  64.62%, 70.77% { transform: translate(6px, -1.5px) scale(.42); stroke-width: 3.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.54%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-cable-car-peaks {
  0% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15%, 65.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.69% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  78.08%, 100% { opacity: 0; transform: translateY(11px); }
}
@media (prefers-reduced-motion: reduce) { .la-cable-car .la-cable-car__cabin, .la-cable-car .la-cable-car__fx-peaks { animation: none !important; } }
`

export function CableCarIcon({ size = 24, animate, className, ...props }: CableCarIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const groundId = `la-cable-car-ground-${uid}`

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
      className={`la-cable-car${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={groundId}>
          <path d="M0 9h24v14.8H0z" />
        </clipPath>
      </defs>
      <path d="M10 3h.01" />
      <path d="M14 2h.01" />
      <path d="m2 9 20-5" />
      <g className="la-cable-car__cabin">
        <path d="M12 12V6.5" />
        <rect width="16" height="10" x="4" y="12" rx="3" />
        <path d="M9 12v5" />
        <path d="M15 12v5" />
        <path d="M4 17h16" />
      </g>
      <g clipPath={`url(#${groundId})`}>
        <path className="la-cable-car__fx-peaks" d="M1 22.5l5.5-4 3 2.2 6.5-6.7 7 8.5" />
      </g>
    </svg>
  )
}

export default CableCarIcon
