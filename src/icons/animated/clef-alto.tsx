import { type SVGProps } from 'react'

export interface ClefAltoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Played like a viola: the outer bar is a string, plucked out to the side by its middle and let go. It swings through
// and back a few times, giving the rest of the clef one push, and comes to rest.
const css = `
.la-clef-alto .la-clef-alto__fx-up { opacity: 0; transform-box: view-box; transform-origin: 6px 4px; }
.la-clef-alto .la-clef-alto__fx-down { opacity: 0; transform-box: view-box; transform-origin: 6px 20px; }
.la-clef-alto:hover .la-clef-alto__fx-up, .la-clef-alto.la-on .la-clef-alto__fx-up { animation: la-clef-alto-up 1s both; }
.la-clef-alto:hover .la-clef-alto__fx-down, .la-clef-alto.la-on .la-clef-alto__fx-down { animation: la-clef-alto-down 1s both; }
.la-clef-alto:hover .la-clef-alto__string, .la-clef-alto.la-on .la-clef-alto__string { animation: la-clef-alto-string 1s both; }
.la-clef-alto:hover .la-clef-alto__curls, .la-clef-alto.la-on .la-clef-alto__curls { animation: la-clef-alto-curls 1s both; }
@keyframes la-clef-alto-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { opacity: 1; transform: skewX(-20deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  35% { opacity: 1; transform: skewX(11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47% { opacity: 1; transform: skewX(-9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { opacity: 1; transform: skewX(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clef-alto-down {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { opacity: 1; transform: skewX(20deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  35% { opacity: 1; transform: skewX(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47% { opacity: 1; transform: skewX(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { opacity: 1; transform: skewX(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clef-alto-string {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 1; }
}
@keyframes la-clef-alto-curls {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-alto .la-clef-alto__fx-up, .la-clef-alto .la-clef-alto__fx-down, .la-clef-alto .la-clef-alto__string, .la-clef-alto .la-clef-alto__curls { animation: none !important; } }
`

export function ClefAltoIcon({ size = 24, animate, className, ...props }: ClefAltoIconProps) {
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
      className={`la-clef-alto${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clef-alto__curls">
        <path d="M10 4v16" />
        <path d="M14 4.764a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236" />
      </g>
      <path className="la-clef-alto__string" d="M6 4v16" />
      <path className="la-clef-alto__fx-up" d="M6 4v8" />
      <path className="la-clef-alto__fx-down" d="M6 20v-8" />
    </svg>
  )
}

export default ClefAltoIcon
