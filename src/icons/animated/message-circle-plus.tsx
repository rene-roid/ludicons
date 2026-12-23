import type { SVGProps } from 'react'

export interface MessageCirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New message: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The plus is wound back while the bubble crouches and cranked round to the next quarter as it pops up.
// A quarter turn brings the plus back onto itself, so it can drop to none unseen.
const css = `
.la-message-circle-plus .la-message-circle-plus__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-plus:hover .la-message-circle-plus__bubble, .la-message-circle-plus.la-on .la-message-circle-plus__bubble { animation: la-message-circle-plus-say 0.95s both; }
@keyframes la-message-circle-plus-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-plus .la-message-circle-plus__plus { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-plus:hover .la-message-circle-plus__plus, .la-message-circle-plus.la-on .la-message-circle-plus__plus { animation: la-message-circle-plus-crank 0.95s both; }
@keyframes la-message-circle-plus-crank {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  50.01%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-plus .la-message-circle-plus__bubble, .la-message-circle-plus .la-message-circle-plus__plus { animation: none !important; } }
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
      <g className="la-message-circle-plus__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g className="la-message-circle-plus__plus">
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCirclePlusIcon
