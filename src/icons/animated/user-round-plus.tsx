import { type SVGProps, useId } from 'react'

export interface UserRoundPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the plus turns and closes up, and a second person steps out from behind the first; they stand together for a
// beat, then the second steps back and the plus opens up again.
const css = `
.la-user-round-plus .la-user-round-plus__sym { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-plus .la-user-round-plus__fx-friend { opacity: 0; transform: translateX(-5px); }
.la-user-round-plus:hover .la-user-round-plus__sym, .la-user-round-plus.la-on .la-user-round-plus__sym { animation: la-user-round-plus-sym 1.1s both; }
.la-user-round-plus:hover .la-user-round-plus__fx-friend, .la-user-round-plus.la-on .la-user-round-plus__fx-friend { animation: la-user-round-plus-fx-friend 1.1s both; }
@keyframes la-user-round-plus-sym {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.91%, 76.36% { transform: rotate(90deg) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-user-round-plus-fx-friend {
  0% { opacity: 0; transform: translateX(-5px); animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; transform: translateX(-5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40.91%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.82% { opacity: 1; transform: translateX(-5px); animation-timing-function: steps(1, end); }
  81.91%, 100% { opacity: 0; transform: translateX(-5px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-plus .la-user-round-plus__sym, .la-user-round-plus .la-user-round-plus__fx-friend { animation: none !important; } }
`

export function UserRoundPlusIcon({ size = 24, animate, className, ...props }: UserRoundPlusIconProps) {
  const id = `la-user-round-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M2 23v-2a8 8 0 0 1 16 0v2zM10 3a5 5 0 0 1 0 10 5 5 0 0 1 0-10z" fill="#000" stroke="#000" strokeWidth={4.2} />
        </mask>
      </defs>
      <path d="M2 21a8 8 0 0 1 13.292-6" />
      <circle cx="10" cy="8" r="5" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-user-round-plus__fx-friend">
          <path className="la-user-round-plus__fx-friend-line" d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
        </g>
      </g>
      <g className="la-user-round-plus__sym">
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </g>
    </svg>
  )
}

export default UserRoundPlusIcon
