import { type SVGProps } from 'react'

export interface ReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent back: the arrow is drawn back towards its bend, then shoots out past its place, pulling its tail up behind
// it, and the whole line glides home. The mirror image of forward; the line is a longer stand-in cut to length by
// dash.
const css = `
.la-reply .la-reply__fx-line { opacity: 0; }
.la-reply:hover .la-reply__head, .la-reply.la-on .la-reply__head { animation: la-reply-head 0.85s both; }
.la-reply:hover .la-reply__fx-line, .la-reply.la-on .la-reply__fx-line { animation: la-reply-fx-line 0.85s both; }
.la-reply:hover .la-reply__line, .la-reply.la-on .la-reply__line { animation: la-reply-line 0.85s both; }
@keyframes la-reply-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { transform: translateX(7px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-reply-fx-line {
  0% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { opacity: 1; stroke-dasharray: 13.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { opacity: 1; stroke-dasharray: 18.08 60; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; }
}
@keyframes la-reply-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-reply .la-reply__head, .la-reply .la-reply__fx-line, .la-reply .la-reply__line { animation: none !important; } }
`

export function ReplyIcon({ size = 24, animate, className, ...props }: ReplyIconProps) {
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
      className={`la-reply${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-reply__head" d="m9 17-5-5 5-5" />
      <path className="la-reply__line" d="M20 18v-2a4 4 0 0 0-4-4H4" />
      <path className="la-reply__fx-line" d="M20 18v-2a4 4 0 0 0-4-4H2" />
    </svg>
  )
}

export default ReplyIcon
