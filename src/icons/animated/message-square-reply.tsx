import type { SVGProps } from 'react'

export interface MessageSquareReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A conversation: your bubble ducks away and the other side speaks up, its tail on the right, with a question; then it ducks away and
// yours pops up again with the arrow shot straight back at them: replied.
const css = `
.la-message-square-reply .la-message-square-reply__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-reply .la-message-square-reply__fx-other { opacity: 0; transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-message-square-reply:hover .la-message-square-reply__bubble, .la-message-square-reply.la-on .la-message-square-reply__bubble { animation: la-message-square-reply-bubble 1.2s both; }
.la-message-square-reply:hover .la-message-square-reply__arrow, .la-message-square-reply.la-on .la-message-square-reply__arrow { animation: la-message-square-reply-arrow 1.2s both; }
.la-message-square-reply:hover .la-message-square-reply__fx-other, .la-message-square-reply.la-on .la-message-square-reply__fx-other { animation: la-message-square-reply-other 1.2s both; }
@keyframes la-message-square-reply-bubble {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  9.25% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-square-reply-arrow {
  0% { transform: none; }
  53.33%, 63.33% { transform: translateX(3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; }
}
@keyframes la-message-square-reply-other {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17%, 45.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  53.42%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-reply .la-message-square-reply__bubble, .la-message-square-reply .la-message-square-reply__arrow, .la-message-square-reply .la-message-square-reply__fx-other { animation: none !important; } }
`

export function MessageSquareReplyIcon({ size = 24, animate, className, ...props }: MessageSquareReplyIconProps) {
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
      className={`la-message-square-reply${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-reply__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g className="la-message-square-reply__arrow">
          <path d="M16 14v-1a2 2 0 0 0-2-2H8" />
          <path d="m11 8-3 3 3 3" />
        </g>
      </g>
      <g className="la-message-square-reply__fx-other">
        <path className="la-message-square-reply__fx-other-bubble" transform="matrix(-1 0 0 1 24 0)" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <path className="la-message-square-reply__fx-other-mark" d="M9.4 8.6a2.6 2.4 0 0 1 5.2 0c0 1.8-2.6 1.8-2.6 3.2M12 15.2h.01" />
      </g>
    </svg>
  )
}

export default MessageSquareReplyIcon
