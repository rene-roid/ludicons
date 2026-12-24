import { type SVGProps } from 'react'

export interface MessageCircleReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Answering: the arrow is drawn back towards its bend, then shoots out the way it points, bigger and a little past
// its place, and eases home. The shaft shortens exactly as far as its head travels.
const css = `
.la-message-circle-reply .la-message-circle-reply__arrow { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-reply:hover .la-message-circle-reply__arrow, .la-message-circle-reply.la-on .la-message-circle-reply__arrow { animation: la-message-circle-reply-arrow 0.82s both; }
.la-message-circle-reply:hover .la-message-circle-reply__head, .la-message-circle-reply.la-on .la-message-circle-reply__head { animation: la-message-circle-reply-head 0.82s both; }
.la-message-circle-reply:hover .la-message-circle-reply__shaft, .la-message-circle-reply.la-on .la-message-circle-reply__shaft { animation: la-message-circle-reply-shaft 0.82s both; }
@keyframes la-message-circle-reply-arrow {
  0% { transform: none; animation-timing-function: linear; }
  30.49% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22% { transform: translateX(-1.6px) scale(1.28); animation-timing-function: linear; }
  65.85% { transform: translateX(-1.6px) scale(1.28); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.34%, 100% { transform: none; }
}
@keyframes la-message-circle-reply-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.83% { transform: translateX(4.26px); animation-timing-function: linear; }
  30.49% { transform: translateX(4.26px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22%, 100% { transform: none; }
}
@keyframes la-message-circle-reply-shaft {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: linear; }
  30.49% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-reply .la-message-circle-reply__arrow, .la-message-circle-reply .la-message-circle-reply__head, .la-message-circle-reply .la-message-circle-reply__shaft { animation: none !important; } }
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
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="la-message-circle-reply__arrow">
        <path className="la-message-circle-reply__shaft" pathLength={1} d="M8 12h6a2 2 0 0 1 2 2v1" />
        <path className="la-message-circle-reply__head" d="m11 15-3-3 3-3" />
      </g>
    </svg>
  )
}

export default MessageCircleReplyIcon
