import { type SVGProps, useId } from 'react'

export interface UserMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the minus is punched down and the floor goes from under the person, who drops straight out of the picture;
// only the dashed outline of an empty seat is left for a beat, and then they pop back up into it.
const css = `
.la-user-minus .la-user-minus__fx-seat { opacity: 0; }
.la-user-minus:hover .la-user-minus__bar, .la-user-minus.la-on .la-user-minus__bar { animation: la-user-minus-punch 1.2s both; }
.la-user-minus:hover .la-user-minus__person, .la-user-minus.la-on .la-user-minus__person { animation: la-user-minus-drop 1.2s both; }
.la-user-minus:hover .la-user-minus__fx-seat, .la-user-minus.la-on .la-user-minus__fx-seat { animation: la-user-minus-seat 1.2s steps(1, end) both; }
@keyframes la-user-minus-punch {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: translateY(2px); }
  53.33% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-minus-drop {
  0% { transform: none; }
  15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translateY(21px); }
  63.33% { transform: translateY(21px); animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  78.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-minus-seat {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  65.83% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-minus .la-user-minus__bar, .la-user-minus .la-user-minus__person, .la-user-minus .la-user-minus__fx-seat { animation: none !important; } }
`

export function UserMinusIcon({ size = 24, animate, className, ...props }: UserMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-minus-floor-${uid}`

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
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <g className="la-user-minus__person">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </g>
      </g>
      <g className="la-user-minus__fx-seat">
        <path className="la-user-minus__fx-seat-body" strokeWidth={1.5} strokeDasharray="1 3.314" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle className="la-user-minus__fx-seat-head" strokeWidth={1.5} strokeDasharray="1 3.189" strokeDashoffset={.5} cx="9" cy="7" r="4" />
      </g>
      <line className="la-user-minus__bar" x1="22" x2="16" y1="11" y2="11" />
    </svg>
  )
}

export default UserMinusIcon
