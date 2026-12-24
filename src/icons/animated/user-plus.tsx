import { type SVGProps, useId } from 'react'

export interface UserPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the plus turns and closes up, and a second person steps out from behind the first; they stand together for a
// beat, then the second steps back and the plus opens up again.
const css = `
.la-user-plus .la-user-plus__sym { transform-box: view-box; transform-origin: 19px 11px; }
.la-user-plus .la-user-plus__fx-friend { opacity: 0; transform: translateX(-6px); }
.la-user-plus:hover .la-user-plus__sym, .la-user-plus.la-on .la-user-plus__sym { animation: la-user-plus-sym 1.1s both; }
.la-user-plus:hover .la-user-plus__fx-friend, .la-user-plus.la-on .la-user-plus__fx-friend { animation: la-user-plus-fx-friend 1.1s both; }
@keyframes la-user-plus-sym {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.91%, 76.36% { transform: rotate(90deg) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-user-plus-fx-friend {
  0% { opacity: 0; transform: translateX(-6px); animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40.91%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.82% { opacity: 1; transform: translateX(-6px); animation-timing-function: steps(1, end); }
  81.91%, 100% { opacity: 0; transform: translateX(-6px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-plus .la-user-plus__sym, .la-user-plus .la-user-plus__fx-friend { animation: none !important; } }
`

export function UserPlusIcon({ size = 24, animate, className, ...props }: UserPlusIconProps) {
  const id = `la-user-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M16 23v-4a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v4zM9 3a4 4 0 0 1 0 8 4 4 0 0 1 0-8z" fill="#000" stroke="#000" strokeWidth={4.2} />
        </mask>
      </defs>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-user-plus__fx-friend">
          <path className="la-user-plus__fx-friend-head" d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path className="la-user-plus__fx-friend-body" d="M22 21v-2a4 4 0 0 0-3-3.87" />
        </g>
      </g>
      <g className="la-user-plus__sym">
        <line x1="19" x2="19" y1="8" y2="14" />
        <line x1="22" x2="16" y1="11" y2="11" />
      </g>
    </svg>
  )
}

export default UserPlusIcon
