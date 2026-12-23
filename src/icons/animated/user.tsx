import type { SVGProps } from 'react'

export interface UserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looks around: the person leans out to one side to peek past you, holds it, then leans across to the other side and
// straightens up. The head swings about the base of the bust, so it stays above the shoulders, which tip a little
// after it.
const css = `
.la-user .la-user__head { transform-box: view-box; transform-origin: 12px 21px; }
.la-user .la-user__body { transform-box: view-box; transform-origin: 12px 21px; }
.la-user:hover .la-user__head, .la-user.la-on .la-user__head { animation: la-user-peek 1.2s both; }
.la-user:hover .la-user__body, .la-user.la-on .la-user__body { animation: la-user-tip 1.2s both; }
@keyframes la-user-peek {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24%, 34% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 68% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-tip {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  27%, 36% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61%, 70% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user .la-user__head, .la-user .la-user__body { animation: none !important; } }
`

export function UserIcon({ size = 24, animate, className, ...props }: UserIconProps) {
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
      className={`la-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user__body" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle className="la-user__head" cx="12" cy="7" r="4" />
    </svg>
  )
}

export default UserIcon
