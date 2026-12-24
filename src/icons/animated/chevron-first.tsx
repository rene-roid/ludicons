import { type SVGProps } from 'react'

export interface ChevronFirstIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the way back to the start: the chevron draws back, then shoots up against the bar with a shaft streaming out
// behind it and knocks the bar on a little; the shaft is reeled in and both come back to their places.
const css = `
.la-chevron-first .la-chevron-first__fx-shaft { opacity: 0; }
.la-chevron-first:hover .la-chevron-first__go, .la-chevron-first.la-on .la-chevron-first__go { animation: la-chevron-first-go 0.9s both; }
.la-chevron-first:hover .la-chevron-first__bar, .la-chevron-first.la-on .la-chevron-first__bar { animation: la-chevron-first-bar 0.9s both; }
.la-chevron-first:hover .la-chevron-first__fx-shaft, .la-chevron-first.la-on .la-chevron-first__fx-shaft { animation: la-chevron-first-shaft 0.9s both; }
@keyframes la-chevron-first-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(2.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.22% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  42.22%, 62.22% { transform: translate(-3.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-chevron-first-bar {
  0%, 32.22% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  42.22%, 62.22% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-chevron-first-shaft {
  0% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33%, 54.44% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-first .la-chevron-first__go, .la-chevron-first .la-chevron-first__bar, .la-chevron-first .la-chevron-first__fx-shaft { animation: none !important; } }
`

export function ChevronFirstIcon({ size = 24, animate, className, ...props }: ChevronFirstIconProps) {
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
      className={`la-chevron-first${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-first__bar" d="M7 6v12" />
      <g className="la-chevron-first__go">
        <path className="la-chevron-first__fx-shaft" pathLength={1} d="M23 12L11 12" />
        <path d="m17 18-6-6 6-6" />
      </g>
    </svg>
  )
}

export default ChevronFirstIcon
