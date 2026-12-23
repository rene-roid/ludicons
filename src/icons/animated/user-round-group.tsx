import type { SVGProps } from 'react'

export interface UserRoundGroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Assemble: the two at the back are gone and the leader is alone in front; one jump to call them and they pop up
// again, first one, then the other, and once the team is complete all three crouch and jump together.
const css = `
.la-user-round-group .la-user-round-group__left { transform-box: view-box; transform-origin: 5px 11px; }
.la-user-round-group .la-user-round-group__right { transform-box: view-box; transform-origin: 19px 11px; }
.la-user-round-group:hover .la-user-round-group__front, .la-user-round-group.la-on .la-user-round-group__front { animation: la-user-round-group-front 1.2s both; }
.la-user-round-group:hover .la-user-round-group__left, .la-user-round-group.la-on .la-user-round-group__left { animation: la-user-round-group-left 1.2s both; }
.la-user-round-group:hover .la-user-round-group__right, .la-user-round-group.la-on .la-user-round-group__right { animation: la-user-round-group-right 1.2s both; }
@keyframes la-user-round-group-front {
  0% { transform: none; }
  9.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { transform: none; }
  61.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.17% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-group-left {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { opacity: 1; transform: scale(.3); }
  9.25% { opacity: 0; transform: scale(.3); }
  27.42% { opacity: 0; transform: scale(.3); }
  27.5% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.33% { opacity: 1; transform: none; }
  61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { opacity: 1; transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.17% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-user-round-group-right {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { opacity: 1; transform: scale(.3); }
  9.25% { opacity: 0; transform: scale(.3); }
  41.58% { opacity: 0; transform: scale(.3); }
  41.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { opacity: 1; transform: none; }
  61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { opacity: 1; transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.17% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-group .la-user-round-group__front, .la-user-round-group .la-user-round-group__left, .la-user-round-group .la-user-round-group__right { animation: none !important; } }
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
      <g className="la-user-round-group__front">
        <path d="M17 21a5 5 0 0 0-10 0" />
        <circle cx="12" cy="13" r="3" />
      </g>
      <g className="la-user-round-group__left">
        <path d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5" />
        <circle cx="5.5" cy="4.5" r="2.5" />
      </g>
      <g className="la-user-round-group__right">
        <path d="M22 10.5a3.5 3.5 0 0 0-5.507-2.868" />
        <circle cx="18.5" cy="4.5" r="2.5" />
      </g>
    </svg>
  )
}

export default UserRoundGroupIcon
