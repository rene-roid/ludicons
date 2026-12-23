import type { SVGProps } from 'react'

export interface UserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looks around: the person leans out to one side to peek past you, holds it, then leans across to the other side and
// straightens up. The head rolls along the shoulders, turning about the centre of their arc, so the two never come
// apart, and the shoulders tip a little after it.
const css = `
.la-user-round .la-user-round__head { transform-box: view-box; transform-origin: 12px 21px; }
.la-user-round .la-user-round__body { transform-box: view-box; transform-origin: 12px 21px; }
.la-user-round:hover .la-user-round__head, .la-user-round.la-on .la-user-round__head { animation: la-user-round-peek 1.2s both; }
.la-user-round:hover .la-user-round__body, .la-user-round.la-on .la-user-round__body { animation: la-user-round-tip 1.2s both; }
@keyframes la-user-round-peek {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24%, 34% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 68% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-round-tip {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  27%, 36% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61%, 70% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round .la-user-round__head, .la-user-round .la-user-round__body { animation: none !important; } }
`

export function UserRoundIcon({ size = 24, animate, className, ...props }: UserRoundIconProps) {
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
      className={`la-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round__body" d="M20 21a8 8 0 0 0-16 0" />
      <circle className="la-user-round__head" cx="12" cy="8" r="5" />
    </svg>
  )
}

export default UserRoundIcon
