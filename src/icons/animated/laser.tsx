import type { SVGProps } from 'react'

export interface LaserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired: the rays close in round the spot and the beam is drawn back to its source; then it shoots in and hits, the
// spot swells with it, and the rays burst away from it and ease into place.
const css = `
.la-laser .la-laser__rays { transform-box: view-box; transform-origin: 9px 12px; }
.la-laser:hover .la-laser__beam, .la-laser.la-on .la-laser__beam { animation: la-laser-beam 0.9s both; }
.la-laser:hover .la-laser__spot, .la-laser.la-on .la-laser__spot { animation: la-laser-spot 0.9s both; }
.la-laser:hover .la-laser__rays, .la-laser.la-on .la-laser__rays { animation: la-laser-rays 0.9s both; }
@keyframes la-laser-beam {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-laser-spot {
  0%, 40% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 57.78% { stroke-width: 5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { stroke-width: 2px; }
}
@keyframes la-laser-rays {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 41% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laser .la-laser__beam, .la-laser .la-laser__spot, .la-laser .la-laser__rays { animation: none !important; } }
`

export function LaserIcon({ size = 24, animate, className, ...props }: LaserIconProps) {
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
      className={`la-laser${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-laser__rays">
        <path d="m13 8 .95-.95" />
        <path d="M13.95 16.95 13 16" />
        <path d="M4 12H2" />
        <path d="M4.05 16.95 5 16" />
        <path d="m5 8-.95-.95" />
        <path d="M9 19v-2" />
        <path d="M9 7V5" />
      </g>
      <path className="la-laser__beam" pathLength={1} d="M22 12h-9" />
      <path className="la-laser__spot" d="M9 12h.01" />
    </svg>
  )
}

export default LaserIcon
