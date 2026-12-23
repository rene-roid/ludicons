import type { SVGProps } from 'react'

export interface ExpandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Small window to full size: the four arrows draw in their shafts and close up corner to corner into one small square,
// which bursts open again: the corners shoot out to the edges with their shafts behind them, hold, and ease home.
const css = `
.la-expand:hover .la-expand__se, .la-expand.la-on .la-expand__se { animation: la-expand-se 1s both; }
.la-expand:hover .la-expand__ne, .la-expand.la-on .la-expand__ne { animation: la-expand-ne 1s both; }
.la-expand:hover .la-expand__sw, .la-expand.la-on .la-expand__sw { animation: la-expand-sw 1s both; }
.la-expand:hover .la-expand__nw, .la-expand.la-on .la-expand__nw { animation: la-expand-nw 1s both; }
.la-expand:hover .la-expand__shaft, .la-expand.la-on .la-expand__shaft { animation: la-expand-shaft 1s both; }
.la-expand:hover .la-expand__shaft-sw, .la-expand.la-on .la-expand__shaft-sw { animation: la-expand-shaft-sw 1s both; }
@keyframes la-expand-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { transform: translate(-4px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 78% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-expand-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { transform: translate(-4px, 4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 78% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-expand-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { transform: translate(4px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 78% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-expand-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 78% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-expand-shaft {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-expand-shaft-sw {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 48% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-expand .la-expand__se, .la-expand .la-expand__ne, .la-expand .la-expand__sw, .la-expand .la-expand__nw, .la-expand .la-expand__shaft, .la-expand .la-expand__shaft-sw { animation: none !important; } }
`

export function ExpandIcon({ size = 24, animate, className, ...props }: ExpandIconProps) {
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
      className={`la-expand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-expand__se">
        <path className="la-expand__shaft" pathLength={1} d="m15 15 6 6" />
        <path d="M21 16v5h-5" />
      </g>
      <g className="la-expand__ne">
        <path className="la-expand__shaft" pathLength={1} d="m15 9 6-6" />
        <path d="M21 8V3h-5" />
      </g>
      <g className="la-expand__sw">
        <path className="la-expand__shaft-sw" pathLength={1} d="m3 21 6-6" />
        <path d="M3 16v5h5" />
      </g>
      <g className="la-expand__nw">
        <path className="la-expand__shaft" pathLength={1} d="M9 9 3 3" />
        <path d="M3 8V3h5" />
      </g>
    </svg>
  )
}

export default ExpandIcon
