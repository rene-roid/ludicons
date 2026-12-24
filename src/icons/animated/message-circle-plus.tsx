import type { SVGProps } from 'react'

export interface MessageCirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new chat: the plus is pressed in, the bubble moves up to make room, and a second one springs up out of its own tail beside it,
// exactly the pair of messages-circle; then the new one ducks away and the plus pops out again.
// The bubble changes size by its path, so its line never gets thinner.
const css = `
.la-message-circle-plus .la-message-circle-plus__fx-small { opacity: 0; }
.la-message-circle-plus .la-message-circle-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-message-circle-plus .la-message-circle-plus__fx-new { opacity: 0; transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-message-circle-plus:hover .la-message-circle-plus__press, .la-message-circle-plus.la-on .la-message-circle-plus__press { animation: la-message-circle-plus-press 1.2s both; }
.la-message-circle-plus:hover .la-message-circle-plus__bubble, .la-message-circle-plus.la-on .la-message-circle-plus__bubble { animation: la-message-circle-plus-bubble 1.2s both; }
.la-message-circle-plus:hover .la-message-circle-plus__fx-small, .la-message-circle-plus.la-on .la-message-circle-plus__fx-small { animation: la-message-circle-plus-small 1.2s both; }
.la-message-circle-plus:hover .la-message-circle-plus__plus, .la-message-circle-plus.la-on .la-message-circle-plus__plus { animation: la-message-circle-plus-plus 1.2s both; }
.la-message-circle-plus:hover .la-message-circle-plus__fx-new, .la-message-circle-plus.la-on .la-message-circle-plus__fx-new { animation: la-message-circle-plus-new 1.2s both; }
@keyframes la-message-circle-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67%, 100% { transform: none; }
}
@keyframes la-message-circle-plus-bubble {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.83% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 1; }
}
@keyframes la-message-circle-plus-small {
  0% { opacity: 0; d: path('M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z'); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; d: path('M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67%, 73.33% { opacity: 1; d: path('M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { opacity: 1; d: path('M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z'); animation-timing-function: steps(1, end); }
  88.42%, 100% { opacity: 0; d: path('M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z'); }
}
@keyframes la-message-circle-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { transform: scale(.3); animation-timing-function: steps(1, end); }
  11.75%, 81.67% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-message-circle-plus-new {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  76.75%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-plus .la-message-circle-plus__press, .la-message-circle-plus .la-message-circle-plus__bubble, .la-message-circle-plus .la-message-circle-plus__fx-small, .la-message-circle-plus .la-message-circle-plus__plus, .la-message-circle-plus .la-message-circle-plus__fx-new { animation: none !important; } }
`

export function MessageCirclePlusIcon({ size = 24, animate, className, ...props }: MessageCirclePlusIconProps) {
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
      className={`la-message-circle-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-plus__press">
        <path className="la-message-circle-plus__bubble" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-plus__fx-small" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        <g className="la-message-circle-plus__plus">
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </g>
      </g>
      <path className="la-message-circle-plus__fx-new" d="M19.95 10.05a7 7 0 0 1 1.412 7.872 1 1 0 0 0-.058.787l.675 2.089a1 1 0 0 1-1.236 1.168l-2.155-.631a1 1 0 0 0-.745.06 7 7 0 0 1-7.793-1.445" />
    </svg>
  )
}

export default MessageCirclePlusIcon
