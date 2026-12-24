import { type SVGProps, useId } from 'react'

export interface SatelliteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signal received: the wave from the ground rises to the satellite and is taken in, ink runs through the satellite
// from the side it came from and out at the far end, and a new wave rises from the ground into its place.
const css = `
.la-satellite .la-satellite__wave, .la-satellite .la-satellite__fx-next { transform-box: view-box; transform-origin: 3px 21px; }
.la-satellite .la-satellite__fx-next, .la-satellite .la-satellite__fx-ink { opacity: 0; }
.la-satellite:hover .la-satellite__wave, .la-satellite.la-on .la-satellite__wave { animation: la-satellite-wave 1s both; }
.la-satellite:hover .la-satellite__fx-next, .la-satellite.la-on .la-satellite__fx-next { animation: la-satellite-fx-next 1s both; }
.la-satellite:hover .la-satellite__fx-ink, .la-satellite.la-on .la-satellite__fx-ink { animation: la-satellite-fx-ink 1s both; }
@keyframes la-satellite-wave {
  0% { opacity: 1; transform: scale(1); stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15% { opacity: 1; transform: scale(1.13); stroke-width: 1.77px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  33% { opacity: 1; transform: scale(1.28); stroke-width: 1.56px; stroke-dasharray: 0.01 2.1; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: scale(1); stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; transform: scale(1); stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-satellite-fx-next {
  0%, 25% { opacity: 0; transform: scale(0.2); stroke-width: 10px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.1% { opacity: 1; transform: scale(0.2); stroke-width: 10px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  88% { opacity: 1; transform: scale(1); stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: scale(1); stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-satellite-fx-ink {
  0%, 19% { opacity: 1; transform: translateX(-19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; transform: translateX(19px); }
}
@media (prefers-reduced-motion: reduce) { .la-satellite .la-satellite__wave, .la-satellite .la-satellite__fx-next, .la-satellite .la-satellite__fx-ink { animation: none !important; } }
`

export function SatelliteIcon({ size = 24, animate, className, ...props }: SatelliteIconProps) {
  const id = `la-satellite-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-satellite${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shape`}>
          <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z" />
          <path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5z" />
          <path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5z" />
        </clipPath>
      </defs>
      <path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5" />
      <path d="M16.5 7.5 19 5" />
      <path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5" />
      <path className="la-satellite__wave" pathLength={1} d="M9 21a6 6 0 0 0-6-6" />
      <path className="la-satellite__fx-next" pathLength={1} d="M9 21a6 6 0 0 0-6-6" />
      <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z" />
      <g clipPath={`url(#${id}-shape)`}>
        <g transform="rotate(-45 12 12)">
          <path className="la-satellite__fx-ink" fill="currentColor" stroke="none" d="M5 0h16v24H5z" />
        </g>
      </g>
    </svg>
  )
}

export default SatelliteIcon
