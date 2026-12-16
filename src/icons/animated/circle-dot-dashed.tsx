import type { SVGProps } from 'react'

export interface CircleDotDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made real, like circle-dashed: the draft ring round the dot closes up into a solid ring, each dash stretching
// forward until it meets the next, holds a beat, and shrinks back into dashes. The dot holds still.
// The join is drawn by eight stand-in arcs, one per gap, from the end of one dash to the start of the next on the
// same circle; each starts hidden inside its dash's round cap, so nothing shows until it grows.
const css = `
.la-circle-dot-dashed .la-circle-dot-dashed__fx-gap { opacity: 0; }
.la-circle-dot-dashed:hover .la-circle-dot-dashed__fx-gap, .la-circle-dot-dashed.la-on .la-circle-dot-dashed__fx-gap { animation: la-circle-dot-dashed-join 1.1s both; }
@keyframes la-circle-dot-dashed-join {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.55, 0, .35, 1); }
  30%, 62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dot-dashed .la-circle-dot-dashed__fx-gap { animation: none !important; } }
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
      <path d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0" />
      <path d="M17.6 3.71a10 10 0 0 1 2.69 2.7" />
      <path d="M21.82 10.1a9.9 9.9 0 0 1 0 3.8" />
      <path d="M20.29 17.6a10 10 0 0 1-2.7 2.69" />
      <path d="M13.9 21.82a9.9 9.9 0 0 1-3.8 0" />
      <path d="M6.4 20.29a10 10 0 0 1-2.69-2.7" />
      <path d="M2.18 13.9a9.9 9.9 0 0 1 0-3.8" />
      <path d="M3.71 6.4a10 10 0 0 1 2.7-2.69" />
      <circle cx="12" cy="12" r="1" />
      <g>
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M6.41 3.71A10 10 0 0 1 10.1 2.18" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M13.9 2.18A10 10 0 0 1 17.6 3.71" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M20.29 6.41A10 10 0 0 1 21.82 10.1" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M21.82 13.9A10 10 0 0 1 20.29 17.6" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M17.59 20.29A10 10 0 0 1 13.9 21.82" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M10.1 21.82A10 10 0 0 1 6.4 20.29" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M3.71 17.59A10 10 0 0 1 2.18 13.9" />
        <path className="la-circle-dot-dashed__fx-gap" pathLength={1} d="M2.18 10.1A10 10 0 0 1 3.71 6.4" />
      </g>
    </svg>
  )
}

export default CircleDotDashedIcon
