import { useId, type SVGProps } from 'react'

export interface EarthIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One day: the Earth leans onto its tilted axis and turns once, the continents drifting across the disc from left to
// right and coming round again, then rights itself (globe's spin and timing).
// The map is one unrolled lap, 30 units long, repeated and clipped by the disc.
const css = `
.la-earth .la-earth__fx-globe, .la-earth .la-earth__fx-map { opacity: 0; }
.la-earth .la-earth__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-earth:hover .la-earth__art, .la-earth.la-on .la-earth__art { animation: la-earth-art 1.15s steps(1, end) both; }
.la-earth:hover .la-earth__fx-globe, .la-earth.la-on .la-earth__fx-globe { animation: la-earth-fx-globe 1.15s steps(1, end) both; }
.la-earth:hover .la-earth__axis, .la-earth.la-on .la-earth__axis { animation: la-earth-tilt 1.15s both; }
.la-earth:hover .la-earth__fx-map, .la-earth.la-on .la-earth__fx-map { animation: la-earth-turn 1.15s both; }
@keyframes la-earth-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-earth-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-earth-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-earth-turn {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  12%, 14% { opacity: 1; transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  90%, 100% { opacity: 1; transform: translateX(30px); }
}
@media (prefers-reduced-motion: reduce) { .la-earth .la-earth__art, .la-earth .la-earth__fx-globe, .la-earth .la-earth__axis, .la-earth .la-earth__fx-map { animation: none !important; } }
`

export function EarthIcon({ size = 24, animate, className, ...props }: EarthIconProps) {
  const id = `la-earth-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-earth${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <g className="la-earth__art">
        <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
        <path d="M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
        <path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
      </g>
      <circle cx="12" cy="12" r="10" />
      <g className="la-earth__fx-globe">
        <g clipPath={`url(#${id})`}>
          <g className="la-earth__axis">
            <path className="la-earth__fx-map" d="M7-2V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h6.5a2 2 0 0 0 2-2v-8M15 26V17a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v9M0 26V13a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2 2 2 0 0 1 2 2v8M-23-2V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h6.5a2 2 0 0 0 2-2v-8M-15 26V17a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v9M-30 26V13a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2 2 2 0 0 1 2 2v8" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EarthIcon
