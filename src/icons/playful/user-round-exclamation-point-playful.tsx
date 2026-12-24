import type { SVGProps } from 'react'

export interface UserRoundExclamationPointPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scared stiff: the exclamation mark leaps up with a shout, and the person drops into their collar with their hair
// standing on end and eyes and mouth wide open, holds it frozen, then gets over it.
const css = `
.la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__head { transform-box: view-box; transform-origin: 12px 8px; }
.la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__fx-hair, .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__fx-face { opacity: 0; }
.la-user-round-exclamation-point-playful:hover .la-user-round-exclamation-point-playful__sym, .la-user-round-exclamation-point-playful.la-on .la-user-round-exclamation-point-playful__sym { animation: la-user-round-exclamation-point-playful-leap 1.1s both; }
.la-user-round-exclamation-point-playful:hover .la-user-round-exclamation-point-playful__head, .la-user-round-exclamation-point-playful.la-on .la-user-round-exclamation-point-playful__head { animation: la-user-round-exclamation-point-playful-head 1.1s both; }
.la-user-round-exclamation-point-playful:hover .la-user-round-exclamation-point-playful__body, .la-user-round-exclamation-point-playful.la-on .la-user-round-exclamation-point-playful__body { animation: la-user-round-exclamation-point-playful-body 1.1s both; }
.la-user-round-exclamation-point-playful:hover .la-user-round-exclamation-point-playful__fx-hair, .la-user-round-exclamation-point-playful.la-on .la-user-round-exclamation-point-playful__fx-hair { animation: la-user-round-exclamation-point-playful-hair 1.1s both; }
.la-user-round-exclamation-point-playful:hover .la-user-round-exclamation-point-playful__fx-face, .la-user-round-exclamation-point-playful.la-on .la-user-round-exclamation-point-playful__fx-face { animation: la-user-round-exclamation-point-playful-face 1.1s steps(1, end) both; }
@keyframes la-user-round-exclamation-point-playful-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.73% { transform: translateY(-8px); }
  34.55% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-playful-head {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translateY(2px); }
  74.55% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-playful-body {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translateY(2px); }
  74.55% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-playful-hair {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.18% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  72.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  81.91% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@keyframes la-user-round-exclamation-point-playful-face {
  0% { opacity: 0; }
  18.18% { opacity: 1; }
  78.18% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__sym, .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__head, .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__body, .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__fx-hair, .la-user-round-exclamation-point-playful .la-user-round-exclamation-point-playful__fx-face { animation: none !important; } }
`

export function UserRoundExclamationPointPlayfulIcon({ size = 24, animate, className, ...props }: UserRoundExclamationPointPlayfulIconProps) {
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
      className={`la-user-round-exclamation-point-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-exclamation-point-playful__body" d="M4 21a8 8 0 0 1 11.99-6.934" />
      <g className="la-user-round-exclamation-point-playful__sym">
        <path d="M19.99 13v4" />
        <path d="M19.99 21H20" />
      </g>
      <g className="la-user-round-exclamation-point-playful__head">
        <circle cx="12" cy="8" r="5" />
        <path className="la-user-round-exclamation-point-playful__fx-hair" pathLength={1} d="M12 3v-3.7" />
        <path className="la-user-round-exclamation-point-playful__fx-hair" pathLength={1} d="M8.9 4 6.4 .3" />
        <path className="la-user-round-exclamation-point-playful__fx-hair" pathLength={1} d="M15.1 4 17.6 .3" />
        <g className="la-user-round-exclamation-point-playful__fx-face">
          <path className="la-user-round-exclamation-point-playful__fx-face-eyes" d="M10 7h.01M14 7h.01" />
          <circle className="la-user-round-exclamation-point-playful__fx-face-mouth" cx="12" cy="10" r=".7" strokeWidth={1.3} />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundExclamationPointPlayfulIcon
