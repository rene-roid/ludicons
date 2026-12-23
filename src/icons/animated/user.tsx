import type { SVGProps } from 'react'

export interface UserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Character creator: the blank avatar tries on one identity after another in crisp snaps, a cap, then long hair, then
// a dark suit and shades, each one pushing its head down a little as it lands, and then goes back to being itself.
const css = `
.la-user .la-user__fx-cap, .la-user .la-user__fx-hair, .la-user .la-user__fx-shades, .la-user .la-user__fx-suit { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-user:hover .la-user__person, .la-user.la-on .la-user__person { animation: la-user-dip 1.2s both; }
.la-user:hover .la-user__fx-cap, .la-user.la-on .la-user__fx-cap { animation: la-user-cap 1.2s both; }
.la-user:hover .la-user__fx-hair, .la-user.la-on .la-user__fx-hair { animation: la-user-hair 1.2s both; }
.la-user:hover .la-user__fx-shades, .la-user.la-on .la-user__fx-shades { animation: la-user-shades 1.2s both; }
.la-user:hover .la-user__fx-suit, .la-user.la-on .la-user__fx-suit { animation: la-user-suit 1.2s steps(1, end) both; }
@keyframes la-user-dip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { transform: none; }
  35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.83% { transform: none; }
  62.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-cap {
  0% { opacity: 0; transform: scale(.7); }
  7.42% { opacity: 0; transform: scale(.7); }
  7.5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { opacity: 1; transform: none; }
  34.92% { opacity: 1; transform: none; }
  35% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-hair {
  0% { opacity: 0; transform: scale(.7); }
  34.92% { opacity: 0; transform: scale(.7); }
  35% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: none; }
  62.42% { opacity: 1; transform: none; }
  62.5% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-shades {
  0% { opacity: 0; transform: scale(.7); }
  62.42% { opacity: 0; transform: scale(.7); }
  62.5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83% { opacity: 1; transform: none; }
  90.75% { opacity: 1; transform: none; }
  90.83% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-suit {
  0% { opacity: 0; }
  62.5% { opacity: 1; }
  90.83% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user .la-user__person, .la-user .la-user__fx-cap, .la-user .la-user__fx-hair, .la-user .la-user__fx-shades, .la-user .la-user__fx-suit { animation: none !important; } }
`

export function UserIcon({ size = 24, animate, className, ...props }: UserIconProps) {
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
      className={`la-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <g className="la-user__person">
        <circle cx="12" cy="7" r="4" />
        <path className="la-user__fx-cap" fill="currentColor" d="M20 6.6H7.5V6.2a4.5 4.5 0 0 1 9 0v.4" />
        <path className="la-user__fx-hair" fill="currentColor" stroke="none" d="M6 15V7a6 6 0 0 1 12 0v8a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1V6.4H9.2V15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" />
        <path className="la-user__fx-shades" fill="currentColor" stroke="none" d="M6.5 5h11v1.8a2.4 2.4 0 0 1-2.4 2.4h-.5a2.4 2.4 0 0 1-2.2-1.6h-.8a2.4 2.4 0 0 1-2.2 1.6h-.5a2.4 2.4 0 0 1-2.4-2.4z" />
      </g>
      <path className="la-user__fx-suit" fill="currentColor" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2z" />
    </svg>
  )
}

export default UserIcon
