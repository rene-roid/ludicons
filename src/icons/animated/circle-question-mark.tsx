import type { SVGProps } from 'react'

export interface CircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Huh?: the question mark leans back a little, then tips its head far over on its dot (message-circle-question-mark's
// tilt), ponders there, and straightens up. The ring is its round window and holds still.
const css = `
.la-circle-question-mark .la-circle-question-mark__mark { transform-box: view-box; transform-origin: 12px 17px; }
.la-circle-question-mark:hover .la-circle-question-mark__mark, .la-circle-question-mark.la-on .la-circle-question-mark__mark { animation: la-circle-question-mark-ponder 1.1s both; }
@keyframes la-circle-question-mark-ponder {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 21% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  42%, 60% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-question-mark .la-circle-question-mark__mark { animation: none !important; } }
`

export function CircleQuestionMarkIcon({ size = 24, animate, className, ...props }: CircleQuestionMarkIconProps) {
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
      className={`la-circle-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-question-mark__mark">
        <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path d="M12 17h.01" />
      </g>
    </svg>
  )
}

export default CircleQuestionMarkIcon
