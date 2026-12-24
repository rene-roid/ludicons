import { type SVGProps, useId } from 'react'

export interface UserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Character creator: the blank avatar tries on one identity after another in crisp snaps, a cap, then long side-swept
// hair, then a secret agent's suit, tie and shades, each one pushing its head down a little as it lands, and then goes back to being itself.
const css = `
.la-user-playful .la-user-playful__fx-cap, .la-user-playful .la-user-playful__fx-hair, .la-user-playful .la-user-playful__fx-shades, .la-user-playful .la-user-playful__fx-suit { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-user-playful:hover .la-user-playful__person, .la-user-playful.la-on .la-user-playful__person { animation: la-user-playful-dip 1.2s both; }
.la-user-playful:hover .la-user-playful__fx-cap, .la-user-playful.la-on .la-user-playful__fx-cap { animation: la-user-playful-cap 1.2s both; }
.la-user-playful:hover .la-user-playful__fx-hair, .la-user-playful.la-on .la-user-playful__fx-hair { animation: la-user-playful-hair 1.2s both; }
.la-user-playful:hover .la-user-playful__fx-shades, .la-user-playful.la-on .la-user-playful__fx-shades { animation: la-user-playful-shades 1.2s both; }
.la-user-playful:hover .la-user-playful__body, .la-user-playful.la-on .la-user-playful__body { animation: la-user-playful-body 1.2s steps(1, end) both; }
.la-user-playful:hover .la-user-playful__fx-suit, .la-user-playful.la-on .la-user-playful__fx-suit { animation: la-user-playful-suit 1.2s steps(1, end) both; }
@keyframes la-user-playful-dip {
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
@keyframes la-user-playful-cap {
  0% { opacity: 0; transform: scale(.7); }
  7.42% { opacity: 0; transform: scale(.7); }
  7.5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { opacity: 1; transform: none; }
  34.92% { opacity: 1; transform: none; }
  35% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-playful-hair {
  0% { opacity: 0; transform: scale(.7); }
  34.92% { opacity: 0; transform: scale(.7); }
  35% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: none; }
  62.42% { opacity: 1; transform: none; }
  62.5% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-playful-shades {
  0% { opacity: 0; transform: scale(.7); }
  62.42% { opacity: 0; transform: scale(.7); }
  62.5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83% { opacity: 1; transform: none; }
  90.75% { opacity: 1; transform: none; }
  90.83% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-playful-suit {
  0% { opacity: 0; }
  62.5% { opacity: 1; }
  90.83% { opacity: 0; }
}
@keyframes la-user-playful-body {
  0% { opacity: 1; }
  62.5% { opacity: 0; }
  90.83%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-playful .la-user-playful__body, .la-user-playful .la-user-playful__person, .la-user-playful .la-user-playful__fx-cap, .la-user-playful .la-user-playful__fx-hair, .la-user-playful .la-user-playful__fx-shades, .la-user-playful .la-user-playful__fx-suit { animation: none !important; } }
`

export function UserPlayfulIcon({ size = 24, animate, className, ...props }: UserPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lapelsId = `la-user-playful-lapels-${uid}`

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
      className={`la-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={lapelsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="none" d="M8.6 13.8h6.8L12 20.1z" />
          <path fill="white" stroke="none" d="M10.9 13.8h2.2l-.5 1.8.8 3L12 20.2l-1.4-1.6.8-3z" />
        </mask>
      </defs>
      <path className="la-user-playful__body" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <g className="la-user-playful__person">
        <circle cx="12" cy="7" r="4" />
        <path className="la-user-playful__fx-cap" fill="currentColor" stroke="none" d="M6.2 7v-.7a5.8 5.8 0 0 1 11.5-.9l3.6.6a1 1 0 0 1-.1 2h-14a1 1 0 0 1-1-1z" />
        <path className="la-user-playful__fx-hair" fill="currentColor" stroke="none" d="M12 .8A6.2 6.2 0 0 0 5.8 7c0 2.9-.4 4.6-1.6 6.1-.5.6-.1 1.4.7 1.4 1.7 0 3.2-.5 4.1-1.5V7.4c2.6-.2 4.3-1.2 5-2.6.1 1.3.5 2.1 1 2.7V13c.9 1 2.4 1.5 4.1 1.5.8 0 1.2-.8.7-1.4C18.6 11.6 18.2 9.9 18.2 7A6.2 6.2 0 0 0 12 .8z" />
        <path className="la-user-playful__fx-shades" fill="currentColor" stroke="none" d="M5.6 5.2h12.8v1.1l-1 .3a2.5 2.5 0 0 1-4.9.4h-1a2.5 2.5 0 0 1-4.9-.4l-1-.3z" />
      </g>
      <g mask={`url(#${lapelsId})`}>
        <path className="la-user-playful__fx-suit" fill="currentColor" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2z" />
      </g>
    </svg>
  )
}

export default UserPlayfulIcon
