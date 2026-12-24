import type { SVGProps } from 'react'

export interface UserRoundArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent to them: the arrow draws back, shoots into the person and is taken in, tail last; then the next one comes in
// from the right and points at them again.
const css = `
.la-user-round-arrow-left:hover .la-user-round-arrow-left__arrow, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__arrow { animation: la-user-round-arrow-left-arrow .95s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__shaft, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__shaft { animation: la-user-round-arrow-left-shaft .95s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__barb, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__barb { animation: la-user-round-arrow-left-barb .95s both; }
@keyframes la-user-round-arrow-left-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.58% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  30.53%, 50.42% { opacity: 1; transform: translateX(-10px); animation-timing-function: steps(1, end); }
  50.53% { opacity: 0; transform: translateX(4px); animation-timing-function: steps(1, end); }
  56.84% { opacity: 1; transform: translateX(4px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  94.74%, 100% { opacity: 1; transform: none; }
}
@keyframes la-user-round-arrow-left-shaft {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.89% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.53% { stroke-dasharray: .01 3; stroke-dashoffset: -.586; animation-timing-function: steps(1, end); }
  56.84% { stroke-dasharray: .66 3; stroke-dashoffset: -.39; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  94.74% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.84%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-arrow-left-barb {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.89% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.53% { stroke-dasharray: .01 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  56.84%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-arrow-left .la-user-round-arrow-left__arrow, .la-user-round-arrow-left .la-user-round-arrow-left__shaft, .la-user-round-arrow-left .la-user-round-arrow-left__barb { animation: none !important; } }
`

export function UserRoundArrowLeftIcon({ size = 24, animate, className, ...props }: UserRoundArrowLeftIconProps) {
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
      className={`la-user-round-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 21a8 8 0 0 1 12.664-6.5" />
      <circle cx="10" cy="8" r="5" />
      <g className="la-user-round-arrow-left__arrow">
        <path className="la-user-round-arrow-left__barb" pathLength={1} d="m19 16-3 3" />
        <path className="la-user-round-arrow-left__shaft" pathLength={1} d="M22 19h-6l3 3" />
      </g>
    </svg>
  )
}

export default UserRoundArrowLeftIcon
