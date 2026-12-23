import type { SVGProps } from 'react'

export interface ClefTrebleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by its own note: a round note head wakes up in the middle of the curl, rolls all the way back down the
// line, taking it up, then races along the whole loop again, laying the clef out behind it.
const css = `
.la-clef-treble .la-clef-treble__fx-head { opacity: 0; offset-path: path("M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5 5 4 0 0 0 5-4 3 3 0 0 0-3-3 3 2 0 0 0-3 2"); offset-anchor: 0 0; offset-rotate: 0deg; transform-box: view-box; transform-origin: 0 0; }
.la-clef-treble:hover .la-clef-treble__line, .la-clef-treble.la-on .la-clef-treble__line { animation: la-clef-treble-line 1.2s both; }
.la-clef-treble:hover .la-clef-treble__fx-head, .la-clef-treble.la-on .la-clef-treble__fx-head { animation: la-clef-treble-head 1.2s both; }
@keyframes la-clef-treble-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  33.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
  37.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  87.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.05; animation-timing-function: steps(1, end); }
  88.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clef-treble-head {
  0% { opacity: 1; offset-distance: 100%; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; offset-distance: 100%; transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  33.33% { opacity: 1; offset-distance: 8%; transform: none; }
  37.5% { opacity: 1; offset-distance: 8%; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  87.5% { opacity: 1; offset-distance: 100%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67% { opacity: 1; offset-distance: 100%; transform: scale(0); }
  100% { opacity: 0; offset-distance: 100%; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-clef-treble .la-clef-treble__line, .la-clef-treble .la-clef-treble__fx-head { animation: none !important; } }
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
      <path className="la-clef-treble__line" pathLength={1} d="M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5 5 4 0 0 0 5-4 3 3 0 0 0-3-3 3 2 0 0 0-3 2" />
      <circle className="la-clef-treble__fx-head" r="1.95" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ClefTrebleIcon
