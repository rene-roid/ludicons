import type { SVGProps } from 'react'

export interface LandPlotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Claiming the land: the flag is lowered to the ground on its foot, hoisted up and planted with a jolt of the plot,
// and the boundary lines shoot out from under it to the edges.
const css = `
.la-land-plot .la-land-plot__flag { transform-box: view-box; transform-origin: 12px 12px; }
.la-land-plot .la-land-plot__line { transform-box: view-box; }
.la-land-plot:hover .la-land-plot__flag, .la-land-plot.la-on .la-land-plot__flag { animation: la-land-plot-hoist .92s both; }
.la-land-plot:hover .la-land-plot__line, .la-land-plot.la-on .la-land-plot__line { animation: la-land-plot-stake .92s both; }
.la-land-plot:hover .la-land-plot__land, .la-land-plot.la-on .la-land-plot__land { animation: la-land-plot-jolt .92s both; }
@keyframes la-land-plot-hoist {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28% { transform: rotate(-58deg); animation-timing-function: ease-in-out; }
  36% { transform: rotate(-62deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54%, 100% { transform: none; }
}
@keyframes la-land-plot-stake {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in-out; }
  22% { stroke-dasharray: 0.2 2; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: steps(1, end); }
  22.1%, 54% { stroke-dasharray: 0.2 2; stroke-dashoffset: -0.4; opacity: 0; animation-timing-function: steps(1, end); }
  54.1% { stroke-dasharray: 0.2 2; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  90%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-land-plot-jolt {
  0%, 54% { transform: none; animation-timing-function: steps(1, end); }
  54.1% { transform: translateY(1px); animation-timing-function: linear; }
  60% { transform: translateY(1px); animation-timing-function: ease-out; }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-land-plot .la-land-plot__flag, .la-land-plot .la-land-plot__line, .la-land-plot .la-land-plot__land { animation: none !important; } }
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
      <g className="la-land-plot__land">
        <path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12" />
        <path className="la-land-plot__line" pathLength={1} d="m6.49 12.85 11.02 6.3" />
        <path className="la-land-plot__line" pathLength={1} d="M17.51 12.85 6.5 19.15" />
      </g>
      <path className="la-land-plot__flag" d="m12 8 6-3-6-3v10" />
    </svg>
  )
}

export default LandPlotIcon
