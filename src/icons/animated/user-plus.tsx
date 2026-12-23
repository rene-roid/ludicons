import type { SVGProps } from 'react'

export interface UserPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the plus rises while the person ducks and braces, then drops into place with weight, and the landing bumps
// them up into the air like the other end of a seesaw.
const css = `
.la-user-plus:hover .la-user-plus__plus, .la-user-plus.la-on .la-user-plus__plus { animation: la-user-plus-drop 1.1s both; }
.la-user-plus:hover .la-user-plus__head, .la-user-plus.la-on .la-user-plus__head { animation: la-user-plus-duck 1.1s both; }
.la-user-plus:hover .la-user-plus__body, .la-user-plus.la-on .la-user-plus__body { animation: la-user-plus-brace 1.1s both; }
@keyframes la-user-plus-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 34% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@keyframes la-user-plus-duck {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 47% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 66% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-user-plus-brace {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 47% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 65% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-plus .la-user-plus__plus, .la-user-plus .la-user-plus__head, .la-user-plus .la-user-plus__body { animation: none !important; } }
`

export function UserPlusIcon({ size = 24, animate, className, ...props }: UserPlusIconProps) {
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
      className={`la-user-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-plus__body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-plus__head" cx="9" cy="7" r="4" />
      <g className="la-user-plus__plus">
        <line x1="19" x2="19" y1="8" y2="14" />
        <line x1="22" x2="16" y1="11" y2="11" />
      </g>
    </svg>
  )
}

export default UserPlusIcon
