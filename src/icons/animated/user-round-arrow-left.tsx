import type { SVGProps } from 'react'

export interface UserRoundArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent to them: the arrow draws back, shoots into the person and is taken in, tail last; then the next one is drawn from the
// right, tail first, and points at them again.
const css = `
.la-user-round-arrow-left:hover .la-user-round-arrow-left__arrow, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__arrow { animation: la-user-round-arrow-left-arrow 1s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__shaft, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__shaft { animation: la-user-round-arrow-left-shaft 1s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__barb, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__barb { animation: la-user-round-arrow-left-barb 1s both; }
@keyframes la-user-round-arrow-left-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  11% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  30% { transform: translateX(-10px); animation-timing-function: steps(1, end); }
  49%, 100% { transform: none; }
}
@keyframes la-user-round-arrow-left-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.9% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: -.586; animation-timing-function: steps(1, end); }
  49% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-user-round-arrow-left-barb {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.9% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  49% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  67.2% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.99; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  95%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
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
