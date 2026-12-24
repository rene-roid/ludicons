import type { SVGProps } from 'react'

export interface UserRoundArrowLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked: the arrow draws back and jabs at the person twice, you there, and their hand shoots straight up, me, with a
// big smile; it stays up for a beat and comes down again.
const css = `
.la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__fx-arm { opacity: 0; transform-box: view-box; transform-origin: 14px 15px; }
.la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__fx-face { opacity: 0; }
.la-user-round-arrow-left-playful:hover .la-user-round-arrow-left-playful__arrow, .la-user-round-arrow-left-playful.la-on .la-user-round-arrow-left-playful__arrow { animation: la-user-round-arrow-left-playful-jab 1.15s both; }
.la-user-round-arrow-left-playful:hover .la-user-round-arrow-left-playful__fx-arm, .la-user-round-arrow-left-playful.la-on .la-user-round-arrow-left-playful__fx-arm { animation: la-user-round-arrow-left-playful-arm 1.15s both; }
.la-user-round-arrow-left-playful:hover .la-user-round-arrow-left-playful__head, .la-user-round-arrow-left-playful.la-on .la-user-round-arrow-left-playful__head { animation: la-user-round-arrow-left-playful-hop 1.15s both; }
.la-user-round-arrow-left-playful:hover .la-user-round-arrow-left-playful__fx-face, .la-user-round-arrow-left-playful.la-on .la-user-round-arrow-left-playful__fx-face { animation: la-user-round-arrow-left-playful-face 1.15s steps(1, end) both; }
@keyframes la-user-round-arrow-left-playful-jab {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.09% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translateX(-4px); }
  37.39% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-arrow-left-playful-arm {
  0% { opacity: 0; transform: rotate(20deg) scale(.1); }
  33.83% { opacity: 0; transform: rotate(20deg) scale(.1); }
  33.91% { opacity: 1; transform: rotate(20deg) scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09% { opacity: 1; transform: none; }
  73.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48% { opacity: 1; transform: rotate(20deg) scale(.1); }
  83.57% { opacity: 0; transform: rotate(20deg) scale(.1); }
  100% { opacity: 0; transform: rotate(20deg) scale(.1); }
}
@keyframes la-user-round-arrow-left-playful-face {
  0% { opacity: 0; }
  33.91% { opacity: 1; }
  81.74% { opacity: 0; }
}
@keyframes la-user-round-arrow-left-playful-hop {
  0% { transform: none; }
  33.04% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.74% { transform: translateY(-1px); }
  73.91% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__arrow, .la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__fx-arm, .la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__head, .la-user-round-arrow-left-playful .la-user-round-arrow-left-playful__fx-face { animation: none !important; } }
`

export function UserRoundArrowLeftPlayfulIcon({ size = 24, animate, className, ...props }: UserRoundArrowLeftPlayfulIconProps) {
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
      className={`la-user-round-arrow-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-user-round-arrow-left-playful__arrow">
        <path d="m19 16-3 3" />
        <path d="M22 19h-6l3 3" />
      </g>
      <path d="M2 21a8 8 0 0 1 12.664-6.5" />
      <g className="la-user-round-arrow-left-playful__fx-arm">
        <path className="la-user-round-arrow-left-playful__fx-arm-bone" d="M14.664 14.5 19.5 6.5" />
        <circle className="la-user-round-arrow-left-playful__fx-arm-hand" cx="19.7" cy="6.2" r=".6" />
      </g>
      <g className="la-user-round-arrow-left-playful__head">
        <circle cx="10" cy="8" r="5" />
        <g className="la-user-round-arrow-left-playful__fx-face">
          <path className="la-user-round-arrow-left-playful__fx-face-eyes" d="M8.3 7.2h.01M11.7 7.2h.01" />
          <path className="la-user-round-arrow-left-playful__fx-face-smile" strokeWidth={1.5} d="M8.2 9.6q1.8 1.7 3.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundArrowLeftPlayfulIcon
