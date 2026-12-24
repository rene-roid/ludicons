import { useId, type SVGProps } from 'react'

export interface DiagramFlowVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Water finds its way down: the top tank fills up, then runs dry through the pipes, which swell with it, and both tanks
// below fill up to the brim; then they are let out.
const css = `
.la-diagram-flow-vertical .la-diagram-flow-vertical__fx-high, .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-low, .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-pipe { opacity: 0; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__fx-high, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__fx-high { animation: la-diagram-flow-vertical-fx-high 1.14s steps(1, end) both; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__fx-low, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__fx-low { animation: la-diagram-flow-vertical-fx-low 1.14s steps(1, end) both; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__high, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__high { animation: la-diagram-flow-vertical-high 1.14s both; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__low, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__low { animation: la-diagram-flow-vertical-low 1.14s both; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__fx-pipe, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__fx-pipe { animation: la-diagram-flow-vertical-fx-pipe 1.14s steps(1, end) both; }
.la-diagram-flow-vertical:hover .la-diagram-flow-vertical__fx-pipe-in, .la-diagram-flow-vertical.la-on .la-diagram-flow-vertical__fx-pipe-in { animation: la-diagram-flow-vertical-fx-pipe-in 1.14s both; }
@keyframes la-diagram-flow-vertical-fx-high {
  0% { opacity: 0; }
  0.09% { opacity: 1; }
  50.44%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-vertical-fx-low {
  0% { opacity: 0; }
  28.95% { opacity: 1; }
  95.61%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-vertical-high {
  0% { transform: translate(0, 8.4px); animation-timing-function: linear; }
  18.42% { transform: translate(6px, 1px); animation-timing-function: linear; }
  22.81% { transform: translate(6px, 1px); animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  50% { transform: translate(0, 8.6px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-diagram-flow-vertical-low {
  0% { transform: translate(0, 22.6px); animation-timing-function: steps(1, end); }
  28.95% { transform: translate(0, 22.6px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  60.53% { transform: translate(6px, 15px); animation-timing-function: steps(1, end); }
  73.68% { transform: translate(6px, 15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.18% { transform: translate(0, 22.8px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-diagram-flow-vertical-fx-pipe {
  0% { opacity: 0; }
  19.74% { opacity: 1; }
  59.65%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-vertical-fx-pipe-in {
  0% { stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  19.74% { stroke-dashoffset: 1.1; animation-timing-function: linear; }
  33.33% { stroke-dashoffset: 0; animation-timing-function: linear; }
  45.61% { stroke-dashoffset: 0; animation-timing-function: linear; }
  59.21%, 100% { stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-high, .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-low, .la-diagram-flow-vertical .la-diagram-flow-vertical__high, .la-diagram-flow-vertical .la-diagram-flow-vertical__low, .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-pipe, .la-diagram-flow-vertical .la-diagram-flow-vertical__fx-pipe-in { animation: none !important; } }
`

export function DiagramFlowVerticalIcon({ size = 24, animate, className, ...props }: DiagramFlowVerticalIconProps) {
  const id = `la-diagram-flow-vertical-${useId().replace(/\W/g, '')}`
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
      className={`la-diagram-flow-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-tank`}>
          <rect x="9" y="2" width="6" height="6" rx="1" />
        </clipPath>
        <clipPath id={`${id}-tanks`}>
          <path d="M3 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM17 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
        </clipPath>
      </defs>
      <path d="M12 8.5a3.5 3.5 0 0 0 3.5 3.5 3.5 3.5 0 0 1 3.5 3.5v.5" />
      <path d="M12 8v.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 0 5 15.5v.5" />
      <g className="la-diagram-flow-vertical__fx-pipe" strokeWidth={4.4} strokeLinecap="butt" strokeDasharray="1.1 1.1">
        <path className="la-diagram-flow-vertical__fx-pipe-in" pathLength={1} d="M12 8v.5a3.5 3.5 0 0 0 3.5 3.5 3.5 3.5 0 0 1 3.5 3.5v.5" />
        <path className="la-diagram-flow-vertical__fx-pipe-in" pathLength={1} d="M12 8v.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 0 5 15.5v.5" />
      </g>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <g fill="currentColor" stroke="none">
        <g className="la-diagram-flow-vertical__fx-high" clipPath={`url(#${id}-tank)`}>
          <path className="la-diagram-flow-vertical__fx-high-art la-diagram-flow-vertical__high" d="M3 0q1.5-1.1 3 0t3 0 3 0 3 0 3 0v8H3z" />
        </g>
        <g className="la-diagram-flow-vertical__fx-low" clipPath={`url(#${id}-tanks)`}>
          <path className="la-diagram-flow-vertical__fx-low-art la-diagram-flow-vertical__low" d="M-6 0q1.5-1.1 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0v8H-6z" />
        </g>
      </g>
    </svg>
  )
}

export default DiagramFlowVerticalIcon
