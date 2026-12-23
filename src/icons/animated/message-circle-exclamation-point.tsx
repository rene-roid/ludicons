import type { SVGProps } from 'react'

export interface MessageCircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Urgent!: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The exclamation mark leaps with the pop, its stem flying higher than its dot, hangs, and slams back down; the bubble is
// knocked down by it for an instant.
const css = `
.la-message-circle-exclamation-point .la-message-circle-exclamation-point__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__bubble, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__bubble { animation: la-message-circle-exclamation-point-say 1s both; }
@keyframes la-message-circle-exclamation-point-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 50% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 60% { transform: scale(.91) rotate(-2deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__stem, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__stem { animation: la-message-circle-exclamation-point-leap 1s both; }
@keyframes la-message-circle-exclamation-point-leap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 50% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 60% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__dot, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__dot { animation: la-message-circle-exclamation-point-hop 1s both; }
@keyframes la-message-circle-exclamation-point-hop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 51% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 61% { transform: translateY(1.2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-exclamation-point .la-message-circle-exclamation-point__bubble, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__stem, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__dot { animation: none !important; } }
`

export function MessageCircleExclamationPointIcon({ size = 24, animate, className, ...props }: MessageCircleExclamationPointIconProps) {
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
      className={`la-message-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-exclamation-point__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-exclamation-point__stem" d="M12 8v4" />
        <path className="la-message-circle-exclamation-point__dot" d="M12 16h.01" />
      </g>
    </svg>
  )
}

export default MessageCircleExclamationPointIcon
