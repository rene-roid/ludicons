import type { SVGProps } from 'react'

export interface MessageCircleCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Code is typed in the message: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The pop throws the two brackets apart and a slash is written between them, </>; it is deleted again and the brackets close.
const css = `
.la-message-circle-code .la-message-circle-code__fx-slash { opacity: 0; }
.la-message-circle-code .la-message-circle-code__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-code:hover .la-message-circle-code__bubble, .la-message-circle-code.la-on .la-message-circle-code__bubble { animation: la-message-circle-code-say 1.15s both; }
@keyframes la-message-circle-code-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-code:hover .la-message-circle-code__left, .la-message-circle-code.la-on .la-message-circle-code__left { animation: la-message-circle-code-left 1.15s both; }
@keyframes la-message-circle-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 70% { transform: translateX(-2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
.la-message-circle-code:hover .la-message-circle-code__right, .la-message-circle-code.la-on .la-message-circle-code__right { animation: la-message-circle-code-right 1.15s both; }
@keyframes la-message-circle-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(-.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 70% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
.la-message-circle-code:hover .la-message-circle-code__fx-slash, .la-message-circle-code.la-on .la-message-circle-code__fx-slash { animation: la-message-circle-code-write 1.15s both; }
@keyframes la-message-circle-code-write {
  0%, 34% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  48%, 66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-code .la-message-circle-code__bubble, .la-message-circle-code .la-message-circle-code__left, .la-message-circle-code .la-message-circle-code__right, .la-message-circle-code .la-message-circle-code__fx-slash { animation: none !important; } }
`

export function MessageCircleCodeIcon({ size = 24, animate, className, ...props }: MessageCircleCodeIconProps) {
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
      className={`la-message-circle-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-code__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-code__left" d="m10 9-3 3 3 3" />
        <path className="la-message-circle-code__right" d="m14 15 3-3-3-3" />
        <path className="la-message-circle-code__fx-slash" pathLength={1} d="M12.9 8.2 11.1 15.8" />
      </g>
    </svg>
  )
}

export default MessageCircleCodeIcon
