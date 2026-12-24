import type { SVGProps } from 'react'

export interface UserRoundPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Says hello: the blank bust makes room, an arm shoots up from its shoulder and waves, and a smiling face shows on
// the head for as long as the wave lasts.
const css = `
.la-user-round-playful .la-user-round-playful__fx-arm { opacity: 0; transform-box: view-box; transform-origin: 16px 15px; }
.la-user-round-playful .la-user-round-playful__fx-face { opacity: 0; }
.la-user-round-playful:hover .la-user-round-playful__person, .la-user-round-playful.la-on .la-user-round-playful__person { animation: la-user-round-playful-room 1.15s both; }
.la-user-round-playful:hover .la-user-round-playful__fx-arm, .la-user-round-playful.la-on .la-user-round-playful__fx-arm { animation: la-user-round-playful-wave 1.15s both; }
.la-user-round-playful:hover .la-user-round-playful__fx-face, .la-user-round-playful.la-on .la-user-round-playful__fx-face { animation: la-user-round-playful-face 1.15s steps(1, end) both; }
@keyframes la-user-round-playful-room {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.04% { transform: translateX(-2px); }
  76.52% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-playful-wave {
  0% { opacity: 0; transform: rotate(30deg) scale(.1); }
  9.48% { opacity: 0; transform: rotate(30deg) scale(.1); }
  9.57% { opacity: 1; transform: rotate(30deg) scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.61% { opacity: 1; transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.65% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.7% { opacity: 1; transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.74% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.17% { opacity: 1; transform: rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.87% { opacity: 1; transform: rotate(30deg) scale(.1); }
  80.96% { opacity: 0; transform: rotate(30deg) scale(.1); }
  100% { opacity: 0; transform: rotate(30deg) scale(.1); }
}
@keyframes la-user-round-playful-face {
  0% { opacity: 0; }
  13.04% { opacity: 1; }
  82.61% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-playful .la-user-round-playful__person, .la-user-round-playful .la-user-round-playful__fx-arm, .la-user-round-playful .la-user-round-playful__fx-face { animation: none !important; } }
`

export function UserRoundPlayfulIcon({ size = 24, animate, className, ...props }: UserRoundPlayfulIconProps) {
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
      className={`la-user-round-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-user-round-playful__person">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
        <g className="la-user-round-playful__fx-face">
          <path className="la-user-round-playful__fx-face-eyes" d="M10.3 7.2h.01M13.7 7.2h.01" />
          <path className="la-user-round-playful__fx-face-smile" strokeWidth={1.5} d="M10.2 9.6q1.8 1.7 3.6 0" />
        </g>
      </g>
      <g className="la-user-round-playful__fx-arm">
        <path className="la-user-round-playful__fx-arm-bone" d="M16.5 14.5 20 7.5" />
        <circle className="la-user-round-playful__fx-arm-hand" cx="20.1" cy="7.2" r=".6" />
      </g>
    </svg>
  )
}

export default UserRoundPlayfulIcon
