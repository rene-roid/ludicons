import { type SVGProps } from 'react'

export interface ChevronLastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the way on to the end: the chevron draws back, then shoots up against the bar with a shaft streaming out behind
// it and knocks the bar on a little; the shaft is reeled in and both come back to their places.
const css = `
.la-chevron-last .la-chevron-last__fx-shaft { opacity: 0; }
.la-chevron-last:hover .la-chevron-last__go, .la-chevron-last.la-on .la-chevron-last__go { animation: la-chevron-last-go 0.9s both; }
.la-chevron-last:hover .la-chevron-last__bar, .la-chevron-last.la-on .la-chevron-last__bar { animation: la-chevron-last-bar 0.9s both; }
.la-chevron-last:hover .la-chevron-last__fx-shaft, .la-chevron-last.la-on .la-chevron-last__fx-shaft { animation: la-chevron-last-shaft 0.9s both; }
@keyframes la-chevron-last-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.22% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  42.22%, 62.22% { transform: translate(3.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-chevron-last-bar {
  0%, 32.22% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  42.22%, 62.22% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-chevron-last-shaft {
  0% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33%, 54.44% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-last .la-chevron-last__go, .la-chevron-last .la-chevron-last__bar, .la-chevron-last .la-chevron-last__fx-shaft { animation: none !important; } }
`

export function ChevronLastIcon({ size = 24, animate, className, ...props }: ChevronLastIconProps) {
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
      className={`la-chevron-last${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-last__bar" d="M17 6v12" />
      <g className="la-chevron-last__go">
        <path className="la-chevron-last__fx-shaft" pathLength={1} d="M1 12L13 12" />
        <path d="m7 18 6-6-6-6" />
      </g>
    </svg>
  )
}

export default ChevronLastIcon
