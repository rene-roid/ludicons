import { type SVGProps } from 'react'

export interface ChevronRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The chevron draws back, then shoots to the right with a long shaft streaming out behind it, a full arrow for
// a moment; the shaft is reeled in after it and the chevron comes back to its place.
const css = `
.la-chevron-right .la-chevron-right__fx-shaft { opacity: 0; }
.la-chevron-right:hover .la-chevron-right__go, .la-chevron-right.la-on .la-chevron-right__go { animation: la-chevron-right-go 0.9s both; }
.la-chevron-right:hover .la-chevron-right__fx-shaft, .la-chevron-right.la-on .la-chevron-right__fx-shaft { animation: la-chevron-right-shaft 0.9s both; }
@keyframes la-chevron-right-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.44% { transform: translate(4.6px, 0px); animation-timing-function: linear; }
  62.22% { transform: translate(4.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-chevron-right-shaft {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  53.33% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  71.11%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-right .la-chevron-right__go, .la-chevron-right .la-chevron-right__fx-shaft { animation: none !important; } }
`

export function ChevronRightIcon({ size = 24, animate, className, ...props }: ChevronRightIconProps) {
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
      className={`la-chevron-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevron-right__go">
        <path className="la-chevron-right__fx-shaft" pathLength={1} d="M0 12L15 12" />
        <path d="m9 18 6-6-6-6" />
      </g>
    </svg>
  )
}

export default ChevronRightIcon
