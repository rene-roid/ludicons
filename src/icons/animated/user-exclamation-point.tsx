import type { SVGProps } from 'react'

export interface UserExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scared stiff: the exclamation mark leaps up with a shout, and the person drops into their collar with their hair
// standing on end and eyes and mouth wide open, holds it frozen, then gets over it.
const css = `
.la-user-exclamation-point .la-user-exclamation-point__head { transform-box: view-box; transform-origin: 12px 7px; }
.la-user-exclamation-point .la-user-exclamation-point__fx-hair, .la-user-exclamation-point .la-user-exclamation-point__fx-face { opacity: 0; }
.la-user-exclamation-point:hover .la-user-exclamation-point__sym, .la-user-exclamation-point.la-on .la-user-exclamation-point__sym { animation: la-user-exclamation-point-leap 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__head, .la-user-exclamation-point.la-on .la-user-exclamation-point__head { animation: la-user-exclamation-point-head 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__body, .la-user-exclamation-point.la-on .la-user-exclamation-point__body { animation: la-user-exclamation-point-body 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-hair, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-hair { animation: la-user-exclamation-point-hair 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-face, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-face { animation: la-user-exclamation-point-face 1.1s steps(1, end) both; }
@keyframes la-user-exclamation-point-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.73% { transform: translateY(-8px); }
  34.55% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-head {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translateY(2.5px) scale(1.12); }
  74.55% { transform: translateY(2.5px) scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-body {
  0% { transform: none; }
  15.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64% { transform: translateY(1.5px); }
  74.55% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-exclamation-point-hair {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.18% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  72.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  81.91% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@keyframes la-user-exclamation-point-face {
  0% { opacity: 0; }
  18.18% { opacity: 1; }
  78.18% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-exclamation-point .la-user-exclamation-point__sym, .la-user-exclamation-point .la-user-exclamation-point__head, .la-user-exclamation-point .la-user-exclamation-point__body, .la-user-exclamation-point .la-user-exclamation-point__fx-hair, .la-user-exclamation-point .la-user-exclamation-point__fx-face { animation: none !important; } }
`

export function UserExclamationPointIcon({ size = 24, animate, className, ...props }: UserExclamationPointIconProps) {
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
      className={`la-user-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-exclamation-point__body" d="M15 15H9a4 4 0 0 0-4 4v2" />
      <g className="la-user-exclamation-point__sym">
        <path d="M18.988 13v4" />
        <path d="M18.988 21h.01" />
      </g>
      <g className="la-user-exclamation-point__head">
        <circle cx="12" cy="7" r="4" />
        <path className="la-user-exclamation-point__fx-hair" pathLength={1} d="M12 3V-.2" />
        <path className="la-user-exclamation-point__fx-hair" pathLength={1} d="M9.3 4 7.2 .6" />
        <path className="la-user-exclamation-point__fx-hair" pathLength={1} d="M14.7 4 16.8 .6" />
        <g className="la-user-exclamation-point__fx-face">
          <path className="la-user-exclamation-point__fx-face-eyes" strokeWidth={1.8} d="M10.5 6h.01M13.5 6h.01" />
          <circle className="la-user-exclamation-point__fx-face-mouth" cx="12" cy="8.5" r=".5" strokeWidth={1.1} />
        </g>
      </g>
    </svg>
  )
}

export default UserExclamationPointIcon
