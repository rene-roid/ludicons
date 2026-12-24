import { type SVGProps } from 'react'

export interface MessageSquareReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Answering: the arrow is drawn back towards its bend, then shoots out the way it points, bigger and a little past
// its place, and eases home. The shaft shortens exactly as far as its head travels.
const css = `
.la-message-square-reply .la-message-square-reply__arrow { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-square-reply:hover .la-message-square-reply__arrow, .la-message-square-reply.la-on .la-message-square-reply__arrow { animation: la-message-square-reply-arrow 0.82s both; }
.la-message-square-reply:hover .la-message-square-reply__head, .la-message-square-reply.la-on .la-message-square-reply__head { animation: la-message-square-reply-head 0.82s both; }
.la-message-square-reply:hover .la-message-square-reply__shaft, .la-message-square-reply.la-on .la-message-square-reply__shaft { animation: la-message-square-reply-shaft 0.82s both; }
@keyframes la-message-square-reply-arrow {
  0% { transform: none; animation-timing-function: linear; }
  30.49% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22% { transform: translateX(-1.6px) scale(1.28); animation-timing-function: linear; }
  65.85% { transform: translateX(-1.6px) scale(1.28); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.34%, 100% { transform: none; }
}
@keyframes la-message-square-reply-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.83% { transform: translateX(4.26px); animation-timing-function: linear; }
  30.49% { transform: translateX(4.26px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22%, 100% { transform: none; }
}
@keyframes la-message-square-reply-shaft {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; animation-timing-function: linear; }
  30.49% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-reply .la-message-square-reply__arrow, .la-message-square-reply .la-message-square-reply__head, .la-message-square-reply .la-message-square-reply__shaft { animation: none !important; } }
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
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <g className="la-message-square-reply__arrow">
        <path className="la-message-square-reply__shaft" pathLength={1} d="M16 14v-1a2 2 0 0 0-2-2H8" />
        <path className="la-message-square-reply__head" d="m11 8-3 3 3 3" />
      </g>
    </svg>
  )
}

export default MessageSquareReplyIcon
