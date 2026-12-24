import type { SVGProps } from 'react'

export interface ExpandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bigger in every direction: the four arrows draw in a little and shoot out to the corners with longer tails behind
// them, hold, and the tails catch up.
const css = `
.la-expand .la-expand__fx-tail { opacity: 0; }
.la-expand:hover .la-expand__se, .la-expand.la-on .la-expand__se { animation: la-expand-se 0.88s both; }
.la-expand:hover .la-expand__ne, .la-expand.la-on .la-expand__ne { animation: la-expand-ne 0.88s both; }
.la-expand:hover .la-expand__sw, .la-expand.la-on .la-expand__sw { animation: la-expand-sw 0.88s both; }
.la-expand:hover .la-expand__nw, .la-expand.la-on .la-expand__nw { animation: la-expand-nw 0.88s both; }
.la-expand:hover .la-expand__fx-tail, .la-expand.la-on .la-expand__fx-tail { animation: la-expand-fx-tail 0.88s both; }
@keyframes la-expand-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(-1.3px, -1.3px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-expand-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(-1.3px, 1.3px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-expand-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(1.3px, -1.3px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-expand-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(1.3px, 1.3px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-expand-fx-tail {
  0% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: linear; }
  18.18% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .3 3; }
}
@media (prefers-reduced-motion: reduce) { .la-expand .la-expand__se, .la-expand .la-expand__ne, .la-expand .la-expand__sw, .la-expand .la-expand__nw, .la-expand .la-expand__fx-tail { animation: none !important; } }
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
        <path d="m15 15 6 6" />
        <path d="M21 16v5h-5" />
        <path className="la-expand__fx-tail" pathLength={1} d="m16 16-3-3" />
      </g>
      <g className="la-expand__ne">
        <path d="m15 9 6-6" />
        <path d="M21 8V3h-5" />
        <path className="la-expand__fx-tail" pathLength={1} d="m16 8-3 3" />
      </g>
      <g className="la-expand__sw">
        <path d="M3 16v5h5" />
        <path d="m3 21 6-6" />
        <path className="la-expand__fx-tail" pathLength={1} d="m8 16 3-3" />
      </g>
      <g className="la-expand__nw">
        <path d="M3 8V3h5" />
        <path d="M9 9 3 3" />
        <path className="la-expand__fx-tail" pathLength={1} d="m8 8 3 3" />
      </g>
    </svg>
  )
}

export default ExpandIcon
