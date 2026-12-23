import type { SVGProps } from 'react'

export interface MessageCircleHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Love, sent: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The heart inside beats twice, lub-dub: it tightens with the crouch, thumps big with the pop, tightens and thumps again,
// and the bubble is pushed by both beats.
const css = `
.la-message-circle-heart .la-message-circle-heart__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-heart:hover .la-message-circle-heart__bubble, .la-message-circle-heart.la-on .la-message-circle-heart__bubble { animation: la-message-circle-heart-say 1.1s both; }
@keyframes la-message-circle-heart-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  46%, 48% { transform: scale(.93) rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 63% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-heart .la-message-circle-heart__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-message-circle-heart:hover .la-message-circle-heart__heart, .la-message-circle-heart.la-on .la-message-circle-heart__heart { animation: la-message-circle-heart-beat 1.1s both; }
@keyframes la-message-circle-heart-beat {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: scale(1.16); animation-timing-function: ease-in-out; }
  46%, 48% { transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 63% { transform: scale(1.22); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-heart .la-message-circle-heart__bubble, .la-message-circle-heart .la-message-circle-heart__heart { animation: none !important; } }
`

export function MessageCircleHeartIcon({ size = 24, animate, className, ...props }: MessageCircleHeartIconProps) {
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
      className={`la-message-circle-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-heart__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-heart__heart" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
      </g>
    </svg>
  )
}

export default MessageCircleHeartIcon
