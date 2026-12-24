import { type SVGProps } from 'react'

export interface CircleDotDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked: the dashes chase each other round the ring until they join into one whole circle, and at that moment
// the dot swells into a big solid one, like a radio button being selected; then the dot settles and the ring
// breaks up into dashes again.
const css = `
.la-circle-dot-dashed .la-circle-dot-dashed__fx-ring { opacity: 0; }
.la-circle-dot-dashed .la-circle-dot-dashed__dot { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dot-dashed:hover .la-circle-dot-dashed__dashes, .la-circle-dot-dashed.la-on .la-circle-dot-dashed__dashes { animation: la-circle-dot-dashed-dashes 0.94s both; }
.la-circle-dot-dashed:hover .la-circle-dot-dashed__fx-ring, .la-circle-dot-dashed.la-on .la-circle-dot-dashed__fx-ring { animation: la-circle-dot-dashed-ring 0.94s both; }
.la-circle-dot-dashed:hover .la-circle-dot-dashed__dot, .la-circle-dot-dashed.la-on .la-circle-dot-dashed__dot { animation: la-circle-dot-dashed-dot 0.94s both; }
@keyframes la-circle-dot-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.87%, 100% { opacity: 1; }
}
@keyframes la-circle-dot-dashed-ring {
  0% { opacity: 1; stroke-dasharray: 21.9 23.1; stroke-dashoffset: 10.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.02% { opacity: 1; stroke-dasharray: 17 28; stroke-dashoffset: 26; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  51.06% { opacity: 1; stroke-dasharray: 45 0; stroke-dashoffset: -79; animation-timing-function: linear; }
  63.83% { opacity: 1; stroke-dasharray: 45 0; stroke-dashoffset: -79; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97.87% { opacity: 1; stroke-dasharray: 21.9 23.1; stroke-dashoffset: -124.05; animation-timing-function: steps(1, end); }
  98.4%, 100% { opacity: 0; stroke-dasharray: 21.9 23.1; stroke-dashoffset: -124.05; }
}
@keyframes la-circle-dot-dashed-dot {
  0% { transform: none; animation-timing-function: linear; }
  31.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.06%, 64.89% { transform: scale(2.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dot-dashed .la-circle-dot-dashed__dashes, .la-circle-dot-dashed .la-circle-dot-dashed__fx-ring, .la-circle-dot-dashed .la-circle-dot-dashed__dot { animation: none !important; } }
`

export function CircleDotDashedIcon({ size = 24, animate, className, ...props }: CircleDotDashedIconProps) {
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
      className={`la-circle-dot-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-dot-dashed__dashes">
        <path d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0" />
        <path d="M17.6 3.71a10 10 0 0 1 2.69 2.7" />
        <path d="M21.82 10.1a9.9 9.9 0 0 1 0 3.8" />
        <path d="M20.29 17.6a10 10 0 0 1-2.7 2.69" />
        <path d="M13.9 21.82a9.9 9.9 0 0 1-3.8 0" />
        <path d="M6.4 20.29a10 10 0 0 1-2.69-2.7" />
        <path d="M2.18 13.9a9.9 9.9 0 0 1 0-3.8" />
        <path d="M3.71 6.4a10 10 0 0 1 2.7-2.69" />
      </g>
      <circle className="la-circle-dot-dashed__fx-ring" cx="12" cy="12" r="10" pathLength="360" />
      <g className="la-circle-dot-dashed__dot">
        <circle cx="12" cy="12" r="1" />
      </g>
    </svg>
  )
}

export default CircleDotDashedIcon
