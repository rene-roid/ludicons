import type { SVGProps } from 'react'

export interface UserGroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Team cheer: everyone ducks into a huddle together, then they spring up one after another, the two at the back
// first and the one in front last and highest.
const css = `
.la-user-group:hover .la-user-group__left, .la-user-group.la-on .la-user-group__left { animation: la-user-group-first 1.2s both; }
.la-user-group:hover .la-user-group__right, .la-user-group.la-on .la-user-group__right { animation: la-user-group-second 1.2s both; }
.la-user-group:hover .la-user-group__front, .la-user-group.la-on .la-user-group__front { animation: la-user-group-leap 1.2s both; }
@keyframes la-user-group-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  31% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 48% { transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-user-group-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 58% { transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-user-group-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-group .la-user-group__left, .la-user-group .la-user-group__right, .la-user-group .la-user-group__front { animation: none !important; } }
`

export function UserGroupIcon({ size = 24, animate, className, ...props }: UserGroupIconProps) {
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
      className={`la-user-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-user-group__left">
        <path d="M5 10H4a2 2 0 0 0-2 2v1" />
        <circle cx="6" cy="4" r="2" />
      </g>
      <g className="la-user-group__right">
        <path d="M19 10h1a2 2 0 0 1 2 2v1" />
        <circle cx="18" cy="4" r="2" />
      </g>
      <g className="la-user-group__front">
        <path d="M17 21v-1a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v1" />
        <circle cx="12" cy="11" r="3" />
      </g>
    </svg>
  )
}

export default UserGroupIcon
