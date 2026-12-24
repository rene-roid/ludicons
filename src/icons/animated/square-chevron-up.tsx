import { type SVGProps } from 'react'

export interface SquareChevronUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Go: the chevron draws back, then shoots up with a shaft streaming out behind it, a full arrow in the square for a
// moment; the shaft is reeled in after it and the chevron comes back to its place.
const css = `
.la-square-chevron-up .la-square-chevron-up__fx-shaft { opacity: 0; }
.la-square-chevron-up:hover .la-square-chevron-up__go, .la-square-chevron-up.la-on .la-square-chevron-up__go { animation: la-square-chevron-up-go 0.9s both; }
.la-square-chevron-up:hover .la-square-chevron-up__fx-shaft, .la-square-chevron-up.la-on .la-square-chevron-up__fx-shaft { animation: la-square-chevron-up-shaft 0.9s both; }
@keyframes la-square-chevron-up-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, 1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.44%, 62.22% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-square-chevron-up-shaft {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 53.33% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevron-up .la-square-chevron-up__go, .la-square-chevron-up .la-square-chevron-up__fx-shaft { animation: none !important; } }
`

export function SquareChevronUpIcon({ size = 24, animate, className, ...props }: SquareChevronUpIconProps) {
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
      className={`la-square-chevron-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-chevron-up__go">
        <path className="la-square-chevron-up__fx-shaft" pathLength={1} d="M12 19.5L12 10" />
        <path d="m8 14 4-4 4 4" />
      </g>
    </svg>
  )
}

export default SquareChevronUpIcon
