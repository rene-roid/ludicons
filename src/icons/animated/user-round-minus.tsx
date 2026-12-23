import { type SVGProps, useId } from 'react'

export interface UserRoundMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the minus is punched down and the floor goes from under the person, who drops straight out of the picture;
// only the dashed outline of an empty seat is left for a beat, and then they pop back up into it.
const css = `
.la-user-round-minus .la-user-round-minus__fx-seat { opacity: 0; }
.la-user-round-minus:hover .la-user-round-minus__bar, .la-user-round-minus.la-on .la-user-round-minus__bar { animation: la-user-round-minus-punch 1.2s both; }
.la-user-round-minus:hover .la-user-round-minus__person, .la-user-round-minus.la-on .la-user-round-minus__person { animation: la-user-round-minus-drop 1.2s both; }
.la-user-round-minus:hover .la-user-round-minus__fx-seat, .la-user-round-minus.la-on .la-user-round-minus__fx-seat { animation: la-user-round-minus-seat 1.2s steps(1, end) both; }
@keyframes la-user-round-minus-punch {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: translate(.8px, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: translate(1px, 2px); }
  71.67% { transform: translate(1px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-minus-drop {
  0% { transform: none; }
  15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translateY(21px); }
  63.33% { transform: translateY(21px); animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  78.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-minus-seat {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  65.83% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-minus .la-user-round-minus__bar, .la-user-round-minus .la-user-round-minus__person, .la-user-round-minus .la-user-round-minus__fx-seat { animation: none !important; } }
`

export function UserRoundMinusIcon({ size = 24, animate, className, ...props }: UserRoundMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-round-minus-floor-${uid}`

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
      className={`la-user-round-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <g className="la-user-round-minus__person">
          <path d="M2 21a8 8 0 0 1 13.292-6" />
          <circle cx="10" cy="8" r="5" />
        </g>
      </g>
      <g className="la-user-round-minus__fx-seat">
        <path className="la-user-round-minus__fx-seat-body" strokeWidth={1.5} strokeDasharray="1 3.338" d="M2 21a8 8 0 0 1 13.292-6" />
        <circle className="la-user-round-minus__fx-seat-head" strokeWidth={1.5} strokeDasharray="1 3.488" strokeDashoffset={.5} cx="10" cy="8" r="5" />
      </g>
      <path className="la-user-round-minus__bar" d="M22 19h-6" />
    </svg>
  )
}

export default UserRoundMinusIcon
