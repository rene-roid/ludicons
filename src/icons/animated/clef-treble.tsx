import { type SVGProps } from 'react'

export interface ClefTrebleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written in one line: a note head swells out of the tail of the clef and runs all the way along it into the curl in
// the middle, taking up the old line ahead of it and laying the new one behind it, and shrinks back into its end.
const css = `
.la-clef-treble .la-clef-treble__fx-note { opacity: 0; }
.la-clef-treble:hover .la-clef-treble__line, .la-clef-treble.la-on .la-clef-treble__line { animation: la-clef-treble-line 1.1s both; }
.la-clef-treble:hover .la-clef-treble__fx-note, .la-clef-treble.la-on .la-clef-treble__fx-note { animation: la-clef-treble-note 1.1s both; }
@keyframes la-clef-treble-line {
  0% { stroke-dasharray: 0.000 0.000 1.05 2; animation-timing-function: linear; }
  5.91% { stroke-dasharray: 0.007 0.048 1.05 2; animation-timing-function: linear; }
  11.82% { stroke-dasharray: 0.031 0.095 1.05 2; animation-timing-function: linear; }
  17.73% { stroke-dasharray: 0.076 0.143 1.05 2; animation-timing-function: linear; }
  23.64% { stroke-dasharray: 0.149 0.190 1.05 2; animation-timing-function: linear; }
  29.55% { stroke-dasharray: 0.255 0.190 1.05 2; animation-timing-function: linear; }
  35.45% { stroke-dasharray: 0.387 0.190 1.05 2; animation-timing-function: linear; }
  41.36% { stroke-dasharray: 0.528 0.190 1.05 2; animation-timing-function: linear; }
  47.27% { stroke-dasharray: 0.654 0.190 1.05 2; animation-timing-function: linear; }
  53.18% { stroke-dasharray: 0.756 0.190 1.05 2; animation-timing-function: linear; }
  59.09% { stroke-dasharray: 0.835 0.165 1.05 2; animation-timing-function: linear; }
  65% { stroke-dasharray: 0.894 0.106 1.05 2; animation-timing-function: linear; }
  70.91% { stroke-dasharray: 0.937 0.063 1.05 2; animation-timing-function: linear; }
  76.82% { stroke-dasharray: 0.967 0.033 1.05 2; animation-timing-function: linear; }
  82.73% { stroke-dasharray: 0.986 0.014 1.05 2; animation-timing-function: linear; }
  88.64% { stroke-dasharray: 0.997 0.003 1.05 2; animation-timing-function: linear; }
  94.55%, 100% { stroke-dasharray: 1.05 0 1.05 2; }
}
@keyframes la-clef-treble-note {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.00px; stroke-dashoffset: 0.000; animation-timing-function: linear; }
  5.91% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 3.13px; stroke-dashoffset: -0.007; animation-timing-function: linear; }
  11.82% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.27px; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  17.73% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.076; animation-timing-function: linear; }
  23.64% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.149; animation-timing-function: linear; }
  29.55% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.255; animation-timing-function: linear; }
  35.45% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.387; animation-timing-function: linear; }
  41.36% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.528; animation-timing-function: linear; }
  47.27% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.654; animation-timing-function: linear; }
  53.18% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.756; animation-timing-function: linear; }
  59.09% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.835; animation-timing-function: linear; }
  65% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.894; animation-timing-function: linear; }
  70.91% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.937; animation-timing-function: linear; }
  76.82% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 5.40px; stroke-dashoffset: -0.967; animation-timing-function: linear; }
  82.73% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.27px; stroke-dashoffset: -0.986; animation-timing-function: linear; }
  88.64% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 3.13px; stroke-dashoffset: -0.997; animation-timing-function: linear; }
  94.55% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.00px; stroke-dashoffset: -0.999; animation-timing-function: linear; }
  94.73%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-width: 2px; stroke-dashoffset: -1.01; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-treble .la-clef-treble__line, .la-clef-treble .la-clef-treble__fx-note { animation: none !important; } }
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
      <path className="la-clef-treble__fx-note" pathLength={1} d="M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5 5 4 0 0 0 5-4 3 3 0 0 0-3-3 3 2 0 0 0-3 2" />
    </svg>
  )
}

export default ClefTrebleIcon
