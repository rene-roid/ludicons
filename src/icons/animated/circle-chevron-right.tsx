import { type SVGProps } from 'react'

export interface CircleChevronRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Go: the chevron draws back, then shoots to the right with a shaft streaming out behind it, a full arrow in the ring
// for a moment; the shaft is reeled in after it and the chevron comes back to its place.
const css = `
.la-circle-chevron-right .la-circle-chevron-right__fx-shaft { opacity: 0; }
.la-circle-chevron-right:hover .la-circle-chevron-right__go, .la-circle-chevron-right.la-on .la-circle-chevron-right__go { animation: la-circle-chevron-right-go 0.9s both; }
.la-circle-chevron-right:hover .la-circle-chevron-right__fx-shaft, .la-circle-chevron-right.la-on .la-circle-chevron-right__fx-shaft { animation: la-circle-chevron-right-shaft 0.9s both; }
@keyframes la-circle-chevron-right-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.44%, 62.22% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-circle-chevron-right-shaft {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 53.33% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-right .la-circle-chevron-right__go, .la-circle-chevron-right .la-circle-chevron-right__fx-shaft { animation: none !important; } }
`

export function CircleChevronRightIcon({ size = 24, animate, className, ...props }: CircleChevronRightIconProps) {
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
      className={`la-circle-chevron-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-chevron-right__go">
        <path className="la-circle-chevron-right__fx-shaft" pathLength={1} d="M4.5 12L14 12" />
        <path d="m10 8 4 4-4 4" />
      </g>
    </svg>
  )
}

export default CircleChevronRightIcon
