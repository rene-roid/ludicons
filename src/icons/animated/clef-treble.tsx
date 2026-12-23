import type { SVGProps } from 'react'

export interface ClefTrebleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The clef leans back and its curl unwinds up the stem, then it swings forward and winds the curl round again in one flourish.
const css = `
.la-clef-treble .la-clef-treble__lean { transform-box: view-box; transform-origin: 12px 20px; }
.la-clef-treble:hover .la-clef-treble__lean, .la-clef-treble.la-on .la-clef-treble__lean { animation: la-clef-treble-swing 1.1s both; }
.la-clef-treble:hover .la-clef-treble__stroke, .la-clef-treble.la-on .la-clef-treble__stroke { animation: la-clef-treble-wind 1.1s both; }
@keyframes la-clef-treble-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  34%, 40% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  72%, 77% { transform: rotate(13deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-clef-treble-wind {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  34%, 40% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .6; animation-timing-function: cubic-bezier(.5,0,.4,1); }
  76%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-treble .la-clef-treble__lean, .la-clef-treble .la-clef-treble__stroke { animation: none !important; } }
`

export function ClefTrebleIcon({ size = 24, animate, className, ...props }: ClefTrebleIconProps) {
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
      className={`la-clef-treble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clef-treble__lean">
        <path className="la-clef-treble__stroke" pathLength={1} d="M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5 5 4 0 0 0 5-4 3 3 0 0 0-3-3 3 2 0 0 0-3 2" />
      </g>
    </svg>
  )
}

export default ClefTrebleIcon
