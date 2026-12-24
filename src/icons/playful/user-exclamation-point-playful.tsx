import type { SVGProps } from 'react'

export interface UserExclamationPointPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scared stiff: the exclamation mark leaps up with a shout, and the person drops into their collar with their hair
// shot up in spikes and eyes and mouth wide open, holds it frozen, then gets over it.
const css = `
.la-user-exclamation-point-playful .la-user-exclamation-point-playful__head, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__fx-hair { transform-box: view-box; transform-origin: 12px 7px; }
.la-user-exclamation-point-playful .la-user-exclamation-point-playful__fx-hair, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__fx-face { opacity: 0; }
.la-user-exclamation-point-playful:hover .la-user-exclamation-point-playful__sym, .la-user-exclamation-point-playful.la-on .la-user-exclamation-point-playful__sym { animation: la-user-exclamation-point-playful-leap 1.1s both; }
.la-user-exclamation-point-playful:hover .la-user-exclamation-point-playful__head, .la-user-exclamation-point-playful.la-on .la-user-exclamation-point-playful__head { animation: la-user-exclamation-point-playful-head 1.1s both; }
.la-user-exclamation-point-playful:hover .la-user-exclamation-point-playful__body, .la-user-exclamation-point-playful.la-on .la-user-exclamation-point-playful__body { animation: la-user-exclamation-point-playful-body 1.1s both; }
.la-user-exclamation-point-playful:hover .la-user-exclamation-point-playful__fx-hair, .la-user-exclamation-point-playful.la-on .la-user-exclamation-point-playful__fx-hair { animation: la-user-exclamation-point-playful-hair 1.1s both; }
.la-user-exclamation-point-playful:hover .la-user-exclamation-point-playful__fx-face, .la-user-exclamation-point-playful.la-on .la-user-exclamation-point-playful__fx-face { animation: la-user-exclamation-point-playful-face 1.1s steps(1, end) both; }
@keyframes la-user-exclamation-point-playful-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.73% { transform: translate(.6px, -6px); }
  34.55% { transform: translate(.6px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-playful-head {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translate(-1px, 2px) scale(1.15); }
  74.55% { transform: translate(-1px, 2px) scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-playful-body {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translateY(1.5px); }
  74.55% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-playful-hair {
  0% { opacity: 0; transform: scale(.72); }
  17.18% { opacity: 0; transform: scale(.72); }
  17.27% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.36% { opacity: 1; transform: none; }
  74.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { opacity: 1; transform: scale(.72); }
  81.91% { opacity: 0; transform: scale(.72); }
  100% { opacity: 0; transform: scale(.72); }
}
@keyframes la-user-exclamation-point-playful-face {
  0% { opacity: 0; }
  18.18% { opacity: 1; }
  78.18% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-exclamation-point-playful .la-user-exclamation-point-playful__sym, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__head, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__body, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__fx-hair, .la-user-exclamation-point-playful .la-user-exclamation-point-playful__fx-face { animation: none !important; } }
`

export function UserExclamationPointPlayfulIcon({ size = 24, animate, className, ...props }: UserExclamationPointPlayfulIconProps) {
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
      className={`la-user-exclamation-point-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-exclamation-point-playful__body" d="M15 15H9a4 4 0 0 0-4 4v2" />
      <g className="la-user-exclamation-point-playful__sym">
        <path d="M18.988 13v4" />
        <path d="M18.988 21h.01" />
      </g>
      <g className="la-user-exclamation-point-playful__head">
        <circle cx="12" cy="7" r="4" />
        <path className="la-user-exclamation-point-playful__fx-hair" fill="currentColor" stroke="currentColor" strokeWidth={.5} d="M 8 4.48 L 7.22 0.65 L 9.3 2.13 L 10 -0.04 L 11.74 1.78 L 13.22 -0.22 L 14.17 2.04 L 16.35 0.57 L 16 4.48 C 14.6 3.6 9.4 3.6 8 4.48 Z" />
        <g className="la-user-exclamation-point-playful__fx-face">
          <path className="la-user-exclamation-point-playful__fx-face-eyes" strokeWidth={1.5} d="M10.65 6.6v.3M13.35 6.6v.3" />
          <circle className="la-user-exclamation-point-playful__fx-face-mouth" fill="currentColor" cx="12" cy="8.85" r=".4" strokeWidth={1} />
        </g>
      </g>
    </svg>
  )
}

export default UserExclamationPointPlayfulIcon
