import type { SVGProps } from 'react'

export interface MessageSquarePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new chat: the plus is pressed in, the bubble moves up to make room, and a second one springs up out of its own tail beside it,
// exactly the pair of messages-square; then the new one ducks away and the plus pops out again.
// The bubble's line gets thicker as it shrinks, so it always looks two pixels wide.
const css = `
.la-message-square-plus .la-message-square-plus__fx-old, .la-message-square-plus .la-message-square-plus__fx-new { opacity: 0; }
.la-message-square-plus .la-message-square-plus__bubble { transform-box: view-box; transform-origin: 2px 3px; }
.la-message-square-plus .la-message-square-plus__plus { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-plus .la-message-square-plus__fx-new { transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-message-square-plus:hover .la-message-square-plus__bubble, .la-message-square-plus.la-on .la-message-square-plus__bubble { animation: la-message-square-plus-bubble 1s both; }
.la-message-square-plus:hover .la-message-square-plus__fx-old, .la-message-square-plus.la-on .la-message-square-plus__fx-old { animation: la-message-square-plus-old 1s both; }
.la-message-square-plus:hover .la-message-square-plus__plus, .la-message-square-plus.la-on .la-message-square-plus__plus { animation: la-message-square-plus-plus 1s both; }
.la-message-square-plus:hover .la-message-square-plus__fx-new, .la-message-square-plus.la-on .la-message-square-plus__fx-new { animation: la-message-square-plus-new 1s both; }
@keyframes la-message-square-plus-bubble {
  0%, 7% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; transform: translateY(-1px) scale(.7, .66); stroke-width: 2.9; animation-timing-function: steps(1, end); }
  21.5% { opacity: 0; transform: translateY(-1px) scale(.7, .66); stroke-width: 2.9; animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translateY(-1px) scale(.7, .66); stroke-width: 2.9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-message-square-plus-old {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.5% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-message-square-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: scale(.3); animation-timing-function: steps(1, end); }
  9.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  78% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-message-square-plus-new {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  21% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  71.1%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-plus .la-message-square-plus__bubble, .la-message-square-plus .la-message-square-plus__fx-old, .la-message-square-plus .la-message-square-plus__plus, .la-message-square-plus .la-message-square-plus__fx-new { animation: none !important; } }
`

export function MessageSquarePlusIcon({ size = 24, animate, className, ...props }: MessageSquarePlusIconProps) {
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
      className={`la-message-square-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-message-square-plus__bubble" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <g className="la-message-square-plus__plus">
        <path d="M12 8v6" />
        <path d="M9 11h6" />
      </g>
      <path className="la-message-square-plus__fx-old" d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      <path className="la-message-square-plus__fx-new" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
    </svg>
  )
}

export default MessageSquarePlusIcon
