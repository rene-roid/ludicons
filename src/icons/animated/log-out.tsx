import { type SVGProps } from 'react'

export interface LogOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed out: the arrow draws back inside, goes out through the doorway, and the door closes behind it; then it opens
// again and the arrow stretches back in.
const css = `
.la-log-out .la-log-out__fx-door { opacity: 0; }
.la-log-out:hover .la-log-out__arrow, .la-log-out.la-on .la-log-out__arrow { animation: la-log-out-arrow 1.05s both; }
.la-log-out:hover .la-log-out__shaft, .la-log-out.la-on .la-log-out__shaft { animation: la-log-out-shaft 1.05s both; }
.la-log-out:hover .la-log-out__fx-door, .la-log-out.la-on .la-log-out__fx-door { animation: la-log-out-door 1.05s both; }
@keyframes la-log-out-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.1%, 62.86% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-log-out-shaft {
  0%, 16.19% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.1%, 64.76% { stroke-dasharray: .55 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-log-out-door {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.43%, 60.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-log-out .la-log-out__arrow, .la-log-out .la-log-out__shaft, .la-log-out .la-log-out__fx-door { animation: none !important; } }
`

export function LogOutIcon({ size = 24, animate, className, ...props }: LogOutIconProps) {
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
      className={`la-log-out${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-log-out__fx-door" pathLength={1} d="M9 3a2 2 0 0 1 2 2v7" />
      <path className="la-log-out__fx-door" pathLength={1} d="M9 21a2 2 0 0 0 2-2v-7" />
      <g className="la-log-out__arrow">
        <path d="m16 17 5-5-5-5" />
        <path className="la-log-out__shaft" pathLength={1} d="M21 12H9" />
      </g>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    </svg>
  )
}

export default LogOutIcon
