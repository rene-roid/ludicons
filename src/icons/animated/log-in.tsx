import { type SVGProps } from 'react'

export interface LogInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed in: the arrow draws back, goes in through the doorway, and the room closes up behind it with the arrow
// inside; then the wall opens again and it comes back out.
const css = `
.la-log-in .la-log-in__fx-wall { opacity: 0; }
.la-log-in:hover .la-log-in__arrow, .la-log-in.la-on .la-log-in__arrow { animation: la-log-in-arrow 1.05s both; }
.la-log-in:hover .la-log-in__shaft, .la-log-in.la-on .la-log-in__shaft { animation: la-log-in-shaft 1.05s both; }
.la-log-in:hover .la-log-in__fx-wall, .la-log-in.la-on .la-log-in__fx-wall { animation: la-log-in-wall 1.05s both; }
@keyframes la-log-in-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.1%, 62.86% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-log-in-shaft {
  0%, 16.19% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.1%, 64.76% { stroke-dasharray: .79 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-log-in-wall {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.43%, 60.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  83.9%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-log-in .la-log-in__arrow, .la-log-in .la-log-in__shaft, .la-log-in .la-log-in__fx-wall { animation: none !important; } }
`

export function LogInIcon({ size = 24, animate, className, ...props }: LogInIconProps) {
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
      className={`la-log-in${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-log-in__fx-wall" pathLength={1} d="M15 3H5a2 2 0 0 0-2 2v7" />
      <path className="la-log-in__fx-wall" pathLength={1} d="M15 21H5a2 2 0 0 1-2-2v-7" />
      <g className="la-log-in__arrow">
        <path d="m10 17 5-5-5-5" />
        <path className="la-log-in__shaft" pathLength={1} d="M15 12H3" />
      </g>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    </svg>
  )
}

export default LogInIcon
