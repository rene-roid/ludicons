import type { SVGProps } from 'react'

export interface MessageCircleMoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a reply: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The pop sets the three dots off: they hop up one after another from the left in a wave, twice, like a chat typing indicator.
const css = `
.la-message-circle-more .la-message-circle-more__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-more:hover .la-message-circle-more__bubble, .la-message-circle-more.la-on .la-message-circle-more__bubble { animation: la-message-circle-more-say 1.2s both; }
@keyframes la-message-circle-more-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-more:hover .la-message-circle-more__l, .la-message-circle-more.la-on .la-message-circle-more__l { animation: la-message-circle-more-hop-l 1.2s both; }
@keyframes la-message-circle-more-hop-l {
  0%, 27% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  36% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  45%, 61% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  70% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  79%, 100% { transform: none; }
}
.la-message-circle-more:hover .la-message-circle-more__m, .la-message-circle-more.la-on .la-message-circle-more__m { animation: la-message-circle-more-hop-m 1.2s both; }
@keyframes la-message-circle-more-hop-m {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  44% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  53%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  78% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  87%, 100% { transform: none; }
}
.la-message-circle-more:hover .la-message-circle-more__r, .la-message-circle-more.la-on .la-message-circle-more__r { animation: la-message-circle-more-hop-r 1.2s both; }
@keyframes la-message-circle-more-hop-r {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  61%, 77% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  86% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-more .la-message-circle-more__bubble, .la-message-circle-more .la-message-circle-more__l, .la-message-circle-more .la-message-circle-more__m, .la-message-circle-more .la-message-circle-more__r { animation: none !important; } }
`

export function MessageCircleMoreIcon({ size = 24, animate, className, ...props }: MessageCircleMoreIconProps) {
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
      className={`la-message-circle-more${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-more__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-more__l" d="M8 12h.01" />
        <path className="la-message-circle-more__m" d="M12 12h.01" />
        <path className="la-message-circle-more__r" d="M16 12h.01" />
      </g>
    </svg>
  )
}

export default MessageCircleMoreIcon
