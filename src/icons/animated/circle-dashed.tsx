import type { SVGProps } from 'react'

export interface CircleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made real: each dash of the placeholder stretches forward round the ring until it meets the next one and the
// outline closes into a solid circle; it holds a beat, then the dashes shrink back to a placeholder.
// The join is drawn by eight stand-in arcs, one per gap, from the end of one dash to the start of the next on the
// same circle; each starts hidden inside its dash's round cap, so nothing shows until it grows.
const css = `
.la-circle-dashed .la-circle-dashed__fx-gap { opacity: 0; }
.la-circle-dashed:hover .la-circle-dashed__fx-gap, .la-circle-dashed.la-on .la-circle-dashed__fx-gap { animation: la-circle-dashed-join 1.1s both; }
@keyframes la-circle-dashed-join {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.55, 0, .35, 1); }
  30%, 62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dashed .la-circle-dashed__fx-gap { animation: none !important; } }
`

export function CircleDashedIcon({ size = 24, animate, className, ...props }: CircleDashedIconProps) {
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
      className={`la-circle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
      <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
      <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
      <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
      <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
      <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
      <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
      <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      <g>
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M6.421 3.701A10 10 0 0 1 10.1 2.182" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M13.9 2.182A10 10 0 0 1 17.609 3.721" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M20.299 6.421A10 10 0 0 1 21.818 10.1" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M21.818 13.9A10 10 0 0 1 20.279 17.609" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M17.579 20.299A10 10 0 0 1 13.9 21.818" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M10.1 21.818A10 10 0 0 1 6.391 20.279" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M3.701 17.579A10 10 0 0 1 2.182 13.9" />
        <path className="la-circle-dashed__fx-gap" pathLength={1} d="M2.182 10.1A10 10 0 0 1 3.721 6.391" />
      </g>
    </svg>
  )
}

export default CircleDashedIcon
