import type { SVGProps } from 'react'

export interface LandPlotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Claiming the land: the flag is lowered on its pole and the boundary lines draw in to the middle of the plot;
// then the flag is hoisted again and the lines run out from under it to the edges.
const css = `
.la-land-plot .la-land-plot__fx-pole, .la-land-plot .la-land-plot__fx-flag { opacity: 0; }
.la-land-plot:hover .la-land-plot__line, .la-land-plot.la-on .la-land-plot__line { animation: la-land-plot-line 0.9s both; }
.la-land-plot:hover .la-land-plot__whole, .la-land-plot.la-on .la-land-plot__whole { animation: la-land-plot-whole 0.9s both; }
.la-land-plot:hover .la-land-plot__fx-pole, .la-land-plot.la-on .la-land-plot__fx-pole { animation: la-land-plot-parts 0.9s both; }
.la-land-plot:hover .la-land-plot__fx-flag, .la-land-plot.la-on .la-land-plot__fx-flag { animation: la-land-plot-parts 0.9s both, la-land-plot-hoist 0.9s both; }
@keyframes la-land-plot-line {
  0%, 3.33% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  32.22% { stroke-dasharray: 0.04 3; stroke-dashoffset: -0.48; opacity: 1; animation-timing-function: steps(1, end); }
  32.33% { stroke-dasharray: 0.04 3; stroke-dashoffset: -0.48; opacity: 0; animation-timing-function: steps(1, end); }
  47.78% { stroke-dasharray: 0.04 3; stroke-dashoffset: -0.48; opacity: 1; animation-timing-function: cubic-bezier(.2, .6, .2, 1); }
  95.56%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-land-plot-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  84.44%, 100% { opacity: 1; }
}
@keyframes la-land-plot-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  84.44%, 100% { opacity: 0; }
}
@keyframes la-land-plot-hoist {
  0%, 3.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.44%, 42.22% { transform: translateY(3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.22%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-land-plot .la-land-plot__line, .la-land-plot .la-land-plot__whole, .la-land-plot .la-land-plot__fx-pole, .la-land-plot .la-land-plot__fx-flag { animation: none !important; } }
`

export function LandPlotIcon({ size = 24, animate, className, ...props }: LandPlotIconProps) {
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
      className={`la-land-plot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12" />
      <path className="la-land-plot__line" pathLength={1} d="m6.49 12.85 11.02 6.3" />
      <path className="la-land-plot__line" pathLength={1} d="M17.51 12.85 6.5 19.15" />
      <path className="la-land-plot__whole" d="m12 8 6-3-6-3v10" />
      <path className="la-land-plot__fx-pole" d="M12 2v10" />
      <path className="la-land-plot__fx-flag" d="m12 8 6-3-6-3" />
    </svg>
  )
}

export default LandPlotIcon
