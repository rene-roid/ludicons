import { type SVGProps, useId } from 'react'

export interface UserPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A friend is added: the plus is pressed in and gone, and a real second person springs up beside the first, exactly
// the pair of the users icon; they stand together for a beat, then the friend ducks away and the plus pops back out.
const css = `
.la-user-plus .la-user-plus__sym { transform-box: view-box; transform-origin: 19px 11px; }
.la-user-plus .la-user-plus__fx-friend { opacity: 0; transform: translateY(21px); }
.la-user-plus:hover .la-user-plus__sym, .la-user-plus.la-on .la-user-plus__sym { animation: la-user-plus-press 1.15s both; }
.la-user-plus:hover .la-user-plus__fx-friend, .la-user-plus.la-on .la-user-plus__fx-friend { animation: la-user-plus-spring 1.15s both; }
.la-user-plus:hover .la-user-plus__person, .la-user-plus.la-on .la-user-plus__person { animation: la-user-plus-greet 1.15s both; }
@keyframes la-user-plus-press {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; transform: rotate(-30deg) scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: rotate(90deg) scale(.2); }
  20.09% { opacity: 0; transform: rotate(90deg) scale(.2); }
  80.78% { opacity: 0; transform: rotate(-90deg) scale(.2); }
  80.87% { opacity: 1; transform: rotate(-90deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.39% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-user-plus-spring {
  0% { opacity: 0; transform: translateY(21px); }
  18.17% { opacity: 0; transform: translateY(21px); }
  18.26% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36.52% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09% { opacity: 1; transform: none; }
  67.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.87% { opacity: 1; transform: translateY(21px); }
  80.96% { opacity: 0; transform: translateY(21px); }
  100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-user-plus-greet {
  0% { transform: none; }
  28.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.83% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-plus .la-user-plus__sym, .la-user-plus .la-user-plus__fx-friend, .la-user-plus .la-user-plus__person { animation: none !important; } }
`

export function UserPlusIcon({ size = 24, animate, className, ...props }: UserPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-plus-floor-${uid}`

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
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
      </defs>
      <g className="la-user-plus__person">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </g>
      <g className="la-user-plus__sym">
        <line x1="19" x2="19" y1="8" y2="14" />
        <line x1="22" x2="16" y1="11" y2="11" />
      </g>
      <g clipPath={`url(#${floorId})`}>
        <g className="la-user-plus__fx-friend">
          <path className="la-user-plus__fx-friend-head" d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path className="la-user-plus__fx-friend-body" d="M22 21v-2a4 4 0 0 0-3-3.87" />
        </g>
      </g>
    </svg>
  )
}

export default UserPlusIcon
