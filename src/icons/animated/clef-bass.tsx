import { type SVGProps } from 'react'

export interface ClefBassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written in one line: a note head swells out of the head of the clef and runs along it down to the tail, taking up
// the old line ahead of it and laying the new one behind it; the two dots swell as it goes past them, the upper one
// first.
const css = `
.la-clef-bass .la-clef-bass__fx-note { opacity: 0; }
.la-clef-bass:hover .la-clef-bass__line, .la-clef-bass.la-on .la-clef-bass__line { animation: la-clef-bass-line 1s both; }
.la-clef-bass:hover .la-clef-bass__fx-note, .la-clef-bass.la-on .la-clef-bass__fx-note { animation: la-clef-bass-note 1s both; }
.la-clef-bass:hover .la-clef-bass__dot-1, .la-clef-bass.la-on .la-clef-bass__dot-1 { animation: la-clef-bass-dot-1 1s both; }
.la-clef-bass:hover .la-clef-bass__dot-2, .la-clef-bass.la-on .la-clef-bass__dot-2 { animation: la-clef-bass-dot-2 1s both; }
@keyframes la-clef-bass-line {
  0% { stroke-dasharray: 0.000 0.000 1.05 2; animation-timing-function: linear; }
  5.88% { stroke-dasharray: 0.007 0.050 1.05 2; animation-timing-function: linear; }
  11.75% { stroke-dasharray: 0.031 0.100 1.05 2; animation-timing-function: linear; }
  17.63% { stroke-dasharray: 0.076 0.150 1.05 2; animation-timing-function: linear; }
  23.5% { stroke-dasharray: 0.149 0.200 1.05 2; animation-timing-function: linear; }
  29.38% { stroke-dasharray: 0.255 0.200 1.05 2; animation-timing-function: linear; }
  35.25% { stroke-dasharray: 0.387 0.200 1.05 2; animation-timing-function: linear; }
  41.13% { stroke-dasharray: 0.528 0.200 1.05 2; animation-timing-function: linear; }
  47% { stroke-dasharray: 0.654 0.200 1.05 2; animation-timing-function: linear; }
  52.88% { stroke-dasharray: 0.756 0.200 1.05 2; animation-timing-function: linear; }
  58.75% { stroke-dasharray: 0.835 0.165 1.05 2; animation-timing-function: linear; }
  64.63% { stroke-dasharray: 0.894 0.106 1.05 2; animation-timing-function: linear; }
  70.5% { stroke-dasharray: 0.937 0.063 1.05 2; animation-timing-function: linear; }
  76.38% { stroke-dasharray: 0.967 0.033 1.05 2; animation-timing-function: linear; }
  82.25% { stroke-dasharray: 0.986 0.014 1.05 2; animation-timing-function: linear; }
  88.13% { stroke-dasharray: 0.997 0.003 1.05 2; animation-timing-function: linear; }
  94%, 100% { stroke-dasharray: 1.05 0 1.05 2; }
}
@keyframes la-clef-bass-note {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.00px; stroke-dashoffset: 0.000; animation-timing-function: linear; }
  5.88% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.93px; stroke-dashoffset: -0.007; animation-timing-function: linear; }
  11.75% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 3.87px; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  17.63% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.076; animation-timing-function: linear; }
  23.5% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.149; animation-timing-function: linear; }
  29.38% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.255; animation-timing-function: linear; }
  35.25% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.387; animation-timing-function: linear; }
  41.13% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.528; animation-timing-function: linear; }
  47% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.654; animation-timing-function: linear; }
  52.88% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.756; animation-timing-function: linear; }
  58.75% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.835; animation-timing-function: linear; }
  64.63% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.894; animation-timing-function: linear; }
  70.5% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.937; animation-timing-function: linear; }
  76.38% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 4.80px; stroke-dashoffset: -0.967; animation-timing-function: linear; }
  82.25% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 3.87px; stroke-dashoffset: -0.986; animation-timing-function: linear; }
  88.13% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.93px; stroke-dashoffset: -0.997; animation-timing-function: linear; }
  94% { opacity: 1; stroke-dasharray: 0 2; stroke-width: 2.00px; stroke-dashoffset: -0.999; animation-timing-function: linear; }
  94.2%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-width: 2px; stroke-dashoffset: -1.01; }
}
@keyframes la-clef-bass-dot-1 {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  43%, 49% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { stroke-width: 2px; }
}
@keyframes la-clef-bass-dot-2 {
  0%, 40% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  53%, 59% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-bass .la-clef-bass__line, .la-clef-bass .la-clef-bass__fx-note, .la-clef-bass .la-clef-bass__dot-1, .la-clef-bass .la-clef-bass__dot-2 { animation: none !important; } }
`

export function ClefBassIcon({ size = 24, animate, className, ...props }: ClefBassIconProps) {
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
      className={`la-clef-bass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-clef-bass__dot-2" d="M19 11h.01" />
      <path className="la-clef-bass__dot-1" d="M19 6h.01" />
      <path className="la-clef-bass__line" pathLength={1} d="M5 8c0-4 4-4 4-4 6 0 6 6 6 6 0 7-10 11-10 11" />
      <path className="la-clef-bass__fx-note" pathLength={1} d="M5 8c0-4 4-4 4-4 6 0 6 6 6 6 0 7-10 11-10 11" />
      <circle cx="7" cy="8" r="2" />
    </svg>
  )
}

export default ClefBassIcon
