import type { SVGProps } from 'react'

export interface MessageCirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new chat: the plus is pressed in, the bubble moves up to make room, and a second one springs up out of its own tail beside it,
// exactly the pair of messages-circle; then the new one ducks away and the plus pops out again.
// The bubble's line gets thicker as it shrinks, so it always looks two pixels wide.
const css = `
.la-message-circle-plus .la-message-circle-plus__fx-old, .la-message-circle-plus .la-message-circle-plus__fx-new { opacity: 0; }
.la-message-circle-plus .la-message-circle-plus__bubble { transform-box: view-box; transform-origin: 2px 22px; }
.la-message-circle-plus .la-message-circle-plus__plus { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-plus .la-message-circle-plus__fx-new { transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-message-circle-plus:hover .la-message-circle-plus__bubble, .la-message-circle-plus.la-on .la-message-circle-plus__bubble { animation: la-message-circle-plus-bubble 1s both; }
.la-message-circle-plus:hover .la-message-circle-plus__fx-old, .la-message-circle-plus.la-on .la-message-circle-plus__fx-old { animation: la-message-circle-plus-old 1s both; }
.la-message-circle-plus:hover .la-message-circle-plus__plus, .la-message-circle-plus.la-on .la-message-circle-plus__plus { animation: la-message-circle-plus-plus 1s both; }
.la-message-circle-plus:hover .la-message-circle-plus__fx-new, .la-message-circle-plus.la-on .la-message-circle-plus__fx-new { animation: la-message-circle-plus-new 1s both; }
@keyframes la-message-circle-plus-bubble {
  0%, 7% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; transform: translate(0px, -7px) scale(.67); stroke-width: 2.95; animation-timing-function: steps(1, end); }
  21.5% { opacity: 0; transform: translate(0px, -7px) scale(.67); stroke-width: 2.95; animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translate(0px, -7px) scale(.67); stroke-width: 2.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-message-circle-plus-old {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.5% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-message-circle-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: scale(.3); animation-timing-function: steps(1, end); }
  9.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  78% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-message-circle-plus-new {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  21% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  71.1%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-plus .la-message-circle-plus__bubble, .la-message-circle-plus .la-message-circle-plus__fx-old, .la-message-circle-plus .la-message-circle-plus__plus, .la-message-circle-plus .la-message-circle-plus__fx-new { animation: none !important; } }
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
      <path className="la-message-circle-plus__bubble" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="la-message-circle-plus__plus">
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </g>
      <path className="la-message-circle-plus__fx-old" d="M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z" />
      <path className="la-message-circle-plus__fx-new" d="M19.95 10.05a7 7 0 0 1 1.412 7.872 1 1 0 0 0-.058.787l.675 2.089a1 1 0 0 1-1.236 1.168l-2.155-.631a1 1 0 0 0-.745.06 7 7 0 0 1-7.793-1.445" />
    </svg>
  )
}

export default MessageCirclePlusIcon
