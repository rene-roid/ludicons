import { type SVGProps } from 'react'

export interface ReplyAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent back to everybody: both heads are drawn back towards the bend, then shoot out one after the other, pulling
// the tail up behind them, and the whole arrow glides home. The same move as reply.
const css = `
.la-reply-all .la-reply-all__fx-line { opacity: 0; }
.la-reply-all:hover .la-reply-all__front, .la-reply-all.la-on .la-reply-all__front { animation: la-reply-all-front 0.85s both; }
.la-reply-all:hover .la-reply-all__head, .la-reply-all.la-on .la-reply-all__head { animation: la-reply-all-head 0.85s both; }
.la-reply-all:hover .la-reply-all__fx-line, .la-reply-all.la-on .la-reply-all__fx-line { animation: la-reply-all-fx-line 0.85s both; }
.la-reply-all:hover .la-reply-all__line, .la-reply-all.la-on .la-reply-all__line { animation: la-reply-all-line 0.85s both; }
@keyframes la-reply-all-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.71%, 25.88% { transform: translateX(6.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44.71%, 50.59% { transform: translateX(-.7px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  91.76%, 100% { transform: none; }
}
@keyframes la-reply-all-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { transform: translateX(6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { transform: translateX(-0.9px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-reply-all-fx-line {
  0% { opacity: 1; stroke-dasharray: 19.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { opacity: 1; stroke-dasharray: 13.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { opacity: 1; stroke-dasharray: 17.18 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; stroke-dasharray: 19.28 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; stroke-dasharray: 19.28 60; stroke-dashoffset: 0; }
}
@keyframes la-reply-all-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-reply-all .la-reply-all__front, .la-reply-all .la-reply-all__head, .la-reply-all .la-reply-all__fx-line, .la-reply-all .la-reply-all__line { animation: none !important; } }
`

export function ReplyAllIcon({ size = 24, animate, className, ...props }: ReplyAllIconProps) {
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
      className={`la-reply-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-reply-all__front" d="m7 17-5-5 5-5" />
      <path className="la-reply-all__head" d="m12 17-5-5 5-5" />
      <path className="la-reply-all__line" d="M22 18v-2a4 4 0 0 0-4-4H7" />
      <path className="la-reply-all__fx-line" d="M22 18v-2a4 4 0 0 0-4-4H5" />
    </svg>
  )
}

export default ReplyAllIcon
