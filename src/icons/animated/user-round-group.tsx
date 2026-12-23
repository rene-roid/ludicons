import type { SVGProps } from 'react'

export interface UserRoundGroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Team cheer: everyone ducks into a huddle together, then they spring up one after another, the two at the back
// first and the one in front last and highest.
const css = `
.la-user-round-group:hover .la-user-round-group__left, .la-user-round-group.la-on .la-user-round-group__left { animation: la-user-round-group-first 1.2s both; }
.la-user-round-group:hover .la-user-round-group__right, .la-user-round-group.la-on .la-user-round-group__right { animation: la-user-round-group-second 1.2s both; }
.la-user-round-group:hover .la-user-round-group__front, .la-user-round-group.la-on .la-user-round-group__front { animation: la-user-round-group-leap 1.2s both; }
@keyframes la-user-round-group-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  31% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 48% { transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-user-round-group-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 58% { transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-user-round-group-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-group .la-user-round-group__left, .la-user-round-group .la-user-round-group__right, .la-user-round-group .la-user-round-group__front { animation: none !important; } }
`

export function UserRoundGroupIcon({ size = 24, animate, className, ...props }: UserRoundGroupIconProps) {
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
      className={`la-user-round-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-user-round-group__left">
        <path d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5" />
        <circle cx="5.5" cy="4.5" r="2.5" />
      </g>
      <g className="la-user-round-group__right">
        <path d="M22 10.5a3.5 3.5 0 0 0-5.507-2.868" />
        <circle cx="18.5" cy="4.5" r="2.5" />
      </g>
      <g className="la-user-round-group__front">
        <path d="M17 21a5 5 0 0 0-10 0" />
        <circle cx="12" cy="13" r="3" />
      </g>
    </svg>
  )
}

export default UserRoundGroupIcon
