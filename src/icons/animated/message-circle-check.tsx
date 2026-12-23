import type { SVGProps } from 'react'

export interface MessageCircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Message read: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The tick's long stroke is pulled part way back while the bubble crouches, and is flicked out as it pops up.
// The tick's path starts at the long stroke's tip, so a negative dash offset pulls that stroke back.
const css = `
.la-message-circle-check .la-message-circle-check__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-check:hover .la-message-circle-check__bubble, .la-message-circle-check.la-on .la-message-circle-check__bubble { animation: la-message-circle-check-say 0.95s both; }
@keyframes la-message-circle-check-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-check .la-message-circle-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-message-circle-check:hover .la-message-circle-check__tick, .la-message-circle-check.la-on .la-message-circle-check__tick { animation: la-message-circle-check-tick 0.95s both; }
@keyframes la-message-circle-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-check:hover .la-message-circle-check__mark, .la-message-circle-check.la-on .la-message-circle-check__mark { animation: la-message-circle-check-flick 0.95s both; }
@keyframes la-message-circle-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  22%, 26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-check .la-message-circle-check__bubble, .la-message-circle-check .la-message-circle-check__tick, .la-message-circle-check .la-message-circle-check__mark { animation: none !important; } }
`

export function MessageCircleCheckIcon({ size = 24, animate, className, ...props }: MessageCircleCheckIconProps) {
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
      className={`la-message-circle-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-check__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g className="la-message-circle-check__tick">
          <path className="la-message-circle-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleCheckIcon
