import type { SVGProps } from 'react'

export interface MessageSquarePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new chat: the plus is pressed in, the bubble moves up to make room, and a second one springs up out of its own tail beside it,
// exactly the pair of messages-square; then the new one ducks away and the plus pops out again.
// The bubble changes size by its path, so its line never gets thinner.
const css = `
.la-message-square-plus .la-message-square-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-message-square-plus .la-message-square-plus__fx-new { opacity: 0; transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-message-square-plus:hover .la-message-square-plus__press, .la-message-square-plus.la-on .la-message-square-plus__press { animation: la-message-square-plus-press 1.2s both; }
.la-message-square-plus:hover .la-message-square-plus__bubble, .la-message-square-plus.la-on .la-message-square-plus__bubble { animation: la-message-square-plus-bubble 1.2s both; }
.la-message-square-plus:hover .la-message-square-plus__plus, .la-message-square-plus.la-on .la-message-square-plus__plus { animation: la-message-square-plus-plus 1.2s both; }
.la-message-square-plus:hover .la-message-square-plus__fx-new, .la-message-square-plus.la-on .la-message-square-plus__fx-new { animation: la-message-square-plus-new 1.2s both; }
@keyframes la-message-square-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67%, 100% { transform: none; }
}
@keyframes la-message-square-plus-bubble {
  0%, 10.83% { d: path('M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67%, 73.33% { d: path('M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { d: path('M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z'); }
}
@keyframes la-message-square-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { transform: scale(.3); animation-timing-function: steps(1, end); }
  11.75%, 81.67% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-message-square-plus-new {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  76.75%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-plus .la-message-square-plus__press, .la-message-square-plus .la-message-square-plus__bubble, .la-message-square-plus .la-message-square-plus__plus, .la-message-square-plus .la-message-square-plus__fx-new { animation: none !important; } }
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
      <g className="la-message-square-plus__press">
        <path className="la-message-square-plus__bubble" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g className="la-message-square-plus__plus">
          <path d="M12 8v6" />
          <path d="M9 11h6" />
        </g>
      </g>
      <path className="la-message-square-plus__fx-new" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
    </svg>
  )
}

export default MessageSquarePlusIcon
