import type { SVGProps } from 'react'

export interface LuggageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time to go: the pull handle is pushed down into the case, yanked out again, and the case is tipped onto
// one wheel and rolled along before it is stood back up.
const css = `
.la-luggage .la-luggage__tilt { transform-box: view-box; transform-origin: 16px 20px; }
.la-luggage:hover .la-luggage__roll, .la-luggage.la-on .la-luggage__roll { animation: la-luggage-roll 1.2s both; }
.la-luggage:hover .la-luggage__tilt, .la-luggage.la-on .la-luggage__tilt { animation: la-luggage-tilt 1.2s both; }
.la-luggage:hover .la-luggage__handle, .la-luggage.la-on .la-luggage__handle { animation: la-luggage-handle 1.2s both; }
@keyframes la-luggage-roll {
  0%, 36% { transform: none; animation-timing-function: ease-in-out; }
  56% { transform: translateX(-3.5px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-luggage-tilt {
  0%, 28% { transform: none; animation-timing-function: ease-in-out; }
  42%, 70% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82%, 100% { transform: none; }
}
@keyframes la-luggage-handle {
  0% { transform: none; stroke-dasharray: 1.0500 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11%, 20% { transform: translateY(4px); stroke-dasharray: 0.7910 2; stroke-dashoffset: -0.1045; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; stroke-dasharray: 1.0500 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-luggage .la-luggage__roll, .la-luggage .la-luggage__tilt, .la-luggage .la-luggage__handle { animation: none !important; } }
`

export function LuggageIcon({ size = 24, animate, className, ...props }: LuggageIconProps) {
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
      className={`la-luggage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-luggage__roll">
        <g className="la-luggage__tilt">
          <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
          <path className="la-luggage__handle" pathLength={1} d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" />
          <path d="M10 20h4" />
          <circle cx="16" cy="20" r="2" />
          <circle cx="8" cy="20" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default LuggageIcon
