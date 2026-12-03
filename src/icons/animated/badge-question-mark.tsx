import type { SVGProps } from 'react'

export interface BadgeQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// "Huh?": the question mark perks up tall while the badge is lifted, is squashed by the slam, then
// tilts its head slowly to one side, ponders, and flips its head to the other side before it straightens.
const css = `
.la-badge-question-mark .la-badge-question-mark__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-question-mark .la-badge-question-mark__fx-tick { opacity: 0; }
.la-badge-question-mark:hover .la-badge-question-mark__seal, .la-badge-question-mark.la-on .la-badge-question-mark__seal { animation: la-badge-question-mark-seal 1.1s both; }
.la-badge-question-mark:hover .la-badge-question-mark__fx-tick, .la-badge-question-mark.la-on .la-badge-question-mark__fx-tick { animation: la-badge-question-mark-tick 1.1s ease-out both; }
@keyframes la-badge-question-mark-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-question-mark-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-question-mark .la-badge-question-mark__hook { transform-box: view-box; transform-origin: 12px 13px; }
.la-badge-question-mark:hover .la-badge-question-mark__hook, .la-badge-question-mark.la-on .la-badge-question-mark__hook { animation: la-badge-question-mark-ponder 1.1s both; }
@keyframes la-badge-question-mark-ponder {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18% { transform: scaleY(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scaleY(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.82% { transform: none; animation-timing-function: ease-in-out; }
  45.45%, 55.45% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  66.36%, 72.73% { transform: rotate(27deg); animation-timing-function: ease-in-out; }
  81.82% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-question-mark .la-badge-question-mark__seal, .la-badge-question-mark .la-badge-question-mark__fx-tick, .la-badge-question-mark .la-badge-question-mark__hook { animation: none !important; } }
`

export function BadgeQuestionMarkIcon({ size = 24, animate, className, ...props }: BadgeQuestionMarkIconProps) {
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
      className={`la-badge-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-question-mark__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <path className="la-badge-question-mark__hook" d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path d="M12 17h.01" />
      </g>
      <path className="la-badge-question-mark__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeQuestionMarkIcon
