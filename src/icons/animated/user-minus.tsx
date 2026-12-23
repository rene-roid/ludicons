import type { SVGProps } from 'react'

export interface UserMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the minus draws back and jabs at the person, catching them under the ear; the head is knocked over and
// the shoulders tip, and both ease back upright as it withdraws.
const css = `
.la-user-minus .la-user-minus__head { transform-box: view-box; transform-origin: 9px 21px; }
.la-user-minus .la-user-minus__body { transform-box: view-box; transform-origin: 9px 21px; }
.la-user-minus:hover .la-user-minus__minus, .la-user-minus.la-on .la-user-minus__minus { animation: la-user-minus-jab 1s both; }
.la-user-minus:hover .la-user-minus__head, .la-user-minus.la-on .la-user-minus__head { animation: la-user-minus-knock 1s both; }
.la-user-minus:hover .la-user-minus__body, .la-user-minus.la-on .la-user-minus__body { animation: la-user-minus-tip 1s both; }
@keyframes la-user-minus-jab {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 26% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 50% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-user-minus-knock {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-user-minus-tip {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-minus .la-user-minus__minus, .la-user-minus .la-user-minus__head, .la-user-minus .la-user-minus__body { animation: none !important; } }
`

export function UserMinusIcon({ size = 24, animate, className, ...props }: UserMinusIconProps) {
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
      className={`la-user-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-minus__body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-minus__head" cx="9" cy="7" r="4" />
      <line className="la-user-minus__minus" x1="22" x2="16" y1="11" y2="11" />
    </svg>
  )
}

export default UserMinusIcon
