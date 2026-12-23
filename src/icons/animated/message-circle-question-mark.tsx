import type { SVGProps } from 'react'

export interface MessageCircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Huh?: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The question mark draws itself up with the crouch, then tilts its head far over on its dot as the bubble pops, ponders,
// and straightens up.
const css = `
.la-message-circle-question-mark .la-message-circle-question-mark__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__bubble, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__bubble { animation: la-message-circle-question-mark-say 1.15s both; }
@keyframes la-message-circle-question-mark-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-question-mark .la-message-circle-question-mark__mark { transform-box: view-box; transform-origin: 12px 17px; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__mark, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__mark { animation: la-message-circle-question-mark-tilt 1.15s both; }
@keyframes la-message-circle-question-mark-tilt {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 64% { transform: rotate(-30deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-question-mark .la-message-circle-question-mark__bubble, .la-message-circle-question-mark .la-message-circle-question-mark__mark { animation: none !important; } }
`

export function MessageCircleQuestionMarkIcon({ size = 24, animate, className, ...props }: MessageCircleQuestionMarkIconProps) {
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
      className={`la-message-circle-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-question-mark__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g className="la-message-circle-question-mark__mark">
          <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
          <path d="M12 17h.01" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleQuestionMarkIcon
