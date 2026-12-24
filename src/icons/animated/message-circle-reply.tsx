import type { SVGProps } from 'react'

export interface MessageCircleReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thinks of an answer and fires it off: three dots hop while the reply is being typed, then they are snatched together into the arrow,
// which shoots back with speed lines behind it and knocks the bubble.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-reply .la-message-circle-reply__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-reply .la-message-circle-reply__fx-a, .la-message-circle-reply .la-message-circle-reply__fx-b, .la-message-circle-reply .la-message-circle-reply__fx-c, .la-message-circle-reply .la-message-circle-reply__fx-speed { opacity: 0; }
.la-message-circle-reply:hover .la-message-circle-reply__bubble, .la-message-circle-reply.la-on .la-message-circle-reply__bubble { animation: la-message-circle-reply-bubble 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__kick, .la-message-circle-reply.la-on .la-message-circle-reply__kick { animation: la-message-circle-reply-kick 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__arrow, .la-message-circle-reply.la-on .la-message-circle-reply__arrow { animation: la-message-circle-reply-arrow 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__fx-a, .la-message-circle-reply.la-on .la-message-circle-reply__fx-a { animation: la-message-circle-reply-a 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__fx-b, .la-message-circle-reply.la-on .la-message-circle-reply__fx-b { animation: la-message-circle-reply-b 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__fx-c, .la-message-circle-reply.la-on .la-message-circle-reply__fx-c { animation: la-message-circle-reply-c 1.2s both; }
.la-message-circle-reply:hover .la-message-circle-reply__fx-speed, .la-message-circle-reply.la-on .la-message-circle-reply__fx-speed { animation: la-message-circle-reply-speed 1.2s both; }
@keyframes la-message-circle-reply-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-circle-reply-kick {
  0%, 59.08% { transform: none; animation-timing-function: steps(1, end); }
  59.17% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5%, 100% { transform: none; }
}
@keyframes la-message-circle-reply-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; transform: translateX(3px); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: translateX(3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.17%, 71.67% { opacity: 1; transform: translateX(-2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-circle-reply-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.5%, 16.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  24.17% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  31.67%, 51.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.75%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-reply-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.5%, 23.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  30.83% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  38.33%, 51.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.75%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-reply-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.5%, 30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  37.5% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  45%, 51.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.75%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-reply-speed {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  58.75%, 65.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; animation-timing-function: steps(1, end); }
  71.75%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-reply .la-message-circle-reply__bubble, .la-message-circle-reply .la-message-circle-reply__kick, .la-message-circle-reply .la-message-circle-reply__arrow, .la-message-circle-reply .la-message-circle-reply__fx-a, .la-message-circle-reply .la-message-circle-reply__fx-b, .la-message-circle-reply .la-message-circle-reply__fx-c, .la-message-circle-reply .la-message-circle-reply__fx-speed { animation: none !important; } }
`

export function MessageCircleReplyIcon({ size = 24, animate, className, ...props }: MessageCircleReplyIconProps) {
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
      className={`la-message-circle-reply${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-reply__kick">
        <g className="la-message-circle-reply__bubble">
          <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
          <g className="la-message-circle-reply__arrow">
            <path d="M8 12h6a2 2 0 0 1 2 2v1" />
            <path d="m11 15-3-3 3-3" />
          </g>
          <path className="la-message-circle-reply__fx-a" d="M8 12h.01" />
          <path className="la-message-circle-reply__fx-b" d="M12 12h.01" />
          <path className="la-message-circle-reply__fx-c" d="M16 12h.01" />
          <path className="la-message-circle-reply__fx-speed" pathLength={1} d="M17.2 10.2h2" />
          <path className="la-message-circle-reply__fx-speed" pathLength={1} d="M17.2 14.4h1.3" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleReplyIcon
