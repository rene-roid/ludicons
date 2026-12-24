import { type SVGProps, useId } from 'react'

export interface FaceSlightlyFrowningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A little sad: the eyes look down and the mouth draws in, one tear wells up under an eye and rolls down the cheek
// until it is gone behind the edge of the face, and the face recovers.
const css = `
.la-face-slightly-frowning .la-face-slightly-frowning__fx-tear { opacity: 0; }
.la-face-slightly-frowning .la-face-slightly-frowning__fx-tear-drop { transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__eyes, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__eyes { animation: la-face-slightly-frowning-eyes 1.15s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__mouth, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__mouth { animation: la-face-slightly-frowning-mouth 1.15s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-tear, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-tear { animation: la-face-slightly-frowning-fx-tear 1.15s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-tear-drop, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-tear-drop { animation: la-face-slightly-frowning-fx-tear-drop 1.15s both; }
@keyframes la-face-slightly-frowning-eyes {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.13%, 53.91% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3%, 100% { transform: none; }
}
@keyframes la-face-slightly-frowning-mouth {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.87%, 57.39% { stroke-dasharray: 0.62 2.1; stroke-dashoffset: -0.19; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-face-slightly-frowning-fx-tear {
  0% { opacity: 0; transform: translate(16.6px, 13.2px); animation-timing-function: steps(1, end); }
  12.17% { opacity: 1; transform: translate(16.6px, 13.2px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(16.9px, 14.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  64.35% { opacity: 1; transform: translate(17.5px, 17.6px); animation-timing-function: linear; }
  83.48% { opacity: 1; transform: translate(17px, 24.6px); animation-timing-function: steps(1, end); }
  84.35%, 100% { opacity: 0; transform: translate(17px, 24.6px); }
}
@keyframes la-face-slightly-frowning-fx-tear-drop {
  0%, 13.04% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  34.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-frowning .la-face-slightly-frowning__eyes, .la-face-slightly-frowning .la-face-slightly-frowning__mouth, .la-face-slightly-frowning .la-face-slightly-frowning__fx-tear, .la-face-slightly-frowning .la-face-slightly-frowning__fx-tear-drop { animation: none !important; } }
`

export function FaceSlightlyFrowningIcon({ size = 24, animate, className, ...props }: FaceSlightlyFrowningIconProps) {
  const id = `la-face-slightly-frowning-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-face-slightly-frowning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-face`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <g className="la-face-slightly-frowning__eyes">
        <path d="M15 10V9" />
        <path d="M9 10V9" />
      </g>
      <path className="la-face-slightly-frowning__mouth" pathLength={1} d="M9 16a5 5 0 0 1 6 0" />
      <g clipPath={`url(#${id}-face)`}>
        <g className="la-face-slightly-frowning__fx-tear">
          <path className="la-face-slightly-frowning__fx-tear-drop" fill="currentColor" stroke="none" d="M0-2.4C.9-1.1 1.6-.3 1.6.7a1.6 1.6 0 0 1-3.2 0C-1.6-.3-.9-1.1 0-2.4z" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceSlightlyFrowningIcon
