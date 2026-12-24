import { type SVGProps } from 'react'

export interface CircleChevronLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Go: the chevron draws back, then shoots to the left with a shaft streaming out behind it, a full arrow in the ring
// for a moment; the shaft is reeled in after it and the chevron comes back to its place.
const css = `
.la-circle-chevron-left .la-circle-chevron-left__fx-shaft { opacity: 0; }
.la-circle-chevron-left:hover .la-circle-chevron-left__go, .la-circle-chevron-left.la-on .la-circle-chevron-left__go { animation: la-circle-chevron-left-go 0.9s both; }
.la-circle-chevron-left:hover .la-circle-chevron-left__fx-shaft, .la-circle-chevron-left.la-on .la-circle-chevron-left__fx-shaft { animation: la-circle-chevron-left-shaft 0.9s both; }
@keyframes la-circle-chevron-left-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.44%, 62.22% { transform: translate(-3.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-circle-chevron-left-shaft {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 53.33% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-left .la-circle-chevron-left__go, .la-circle-chevron-left .la-circle-chevron-left__fx-shaft { animation: none !important; } }
`

export function CircleChevronLeftIcon({ size = 24, animate, className, ...props }: CircleChevronLeftIconProps) {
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
      className={`la-circle-chevron-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-chevron-left__go">
        <path className="la-circle-chevron-left__fx-shaft" pathLength={1} d="M19.5 12L10 12" />
        <path d="m14 16-4-4 4-4" />
      </g>
    </svg>
  )
}

export default CircleChevronLeftIcon
