import type { SVGProps } from 'react'

export interface MessageCircleCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A line of code is sent: the brackets press together, a slash is struck between them and drives them apart,
// and the whole sign for code stands in the bubble; the slash runs out and the brackets close up again.
const css = `
.la-message-circle-code .la-message-circle-code__fx-slash { opacity: 0; }
.la-message-circle-code:hover .la-message-circle-code__left, .la-message-circle-code.la-on .la-message-circle-code__left { animation: la-message-circle-code-left .85s both; }
.la-message-circle-code:hover .la-message-circle-code__right, .la-message-circle-code.la-on .la-message-circle-code__right { animation: la-message-circle-code-right .85s both; }
.la-message-circle-code:hover .la-message-circle-code__fx-slash, .la-message-circle-code.la-on .la-message-circle-code__fx-slash { animation: la-message-circle-code-strike .85s both; }
@keyframes la-message-circle-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.29%, 20% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.65%, 65.88% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-message-circle-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.29%, 20% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.65%, 65.88% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-message-circle-code-strike {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  22.35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.82%, 63.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  78.94%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-code .la-message-circle-code__left, .la-message-circle-code .la-message-circle-code__right, .la-message-circle-code .la-message-circle-code__fx-slash { animation: none !important; } }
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
      <path className="la-message-circle-code__left" d="m10 9-3 3 3 3" />
      <path className="la-message-circle-code__right" d="m14 15 3-3-3-3" />
      <path className="la-message-circle-code__fx-slash" pathLength={1} d="m12.8 8.4-1.6 7.2" />
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    </svg>
  )
}

export default MessageCircleCodeIcon
