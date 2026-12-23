import type { SVGProps } from 'react'

export interface UserRoundArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent back: the arrow draws back, then shoots left in under the person's shoulder, and the head and shoulders are
// swept over the way it points; it slides back out and they straighten up.
const css = `
.la-user-round-arrow-left .la-user-round-arrow-left__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-arrow-left .la-user-round-arrow-left__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__arrow, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__arrow { animation: la-user-round-arrow-left-shoot 1.1s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__head, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__head { animation: la-user-round-arrow-left-sweep 1.1s both; }
.la-user-round-arrow-left:hover .la-user-round-arrow-left__body, .la-user-round-arrow-left.la-on .la-user-round-arrow-left__body { animation: la-user-round-arrow-left-tip 1.1s both; }
@keyframes la-user-round-arrow-left-shoot {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 24% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42%, 54% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-user-round-arrow-left-sweep {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-user-round-arrow-left-tip {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-arrow-left .la-user-round-arrow-left__arrow, .la-user-round-arrow-left .la-user-round-arrow-left__head, .la-user-round-arrow-left .la-user-round-arrow-left__body { animation: none !important; } }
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
      <path className="la-user-round-arrow-left__body" d="M2 21a8 8 0 0 1 12.664-6.5" />
      <circle className="la-user-round-arrow-left__head" cx="10" cy="8" r="5" />
      <g className="la-user-round-arrow-left__arrow">
        <path d="m19 16-3 3" />
        <path d="M22 19h-6l3 3" />
      </g>
    </svg>
  )
}

export default UserRoundArrowLeftIcon
