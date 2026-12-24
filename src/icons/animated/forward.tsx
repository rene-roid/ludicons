import { type SVGProps } from 'react'

export interface ForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent on: the arrow is drawn back towards its bend, then shoots out past its place, pulling its tail up behind it,
// and the whole line glides home. The line is a longer stand-in cut to length by dash, with the same times and easing
// as the point.
const css = `
.la-forward .la-forward__fx-line { opacity: 0; }
.la-forward:hover .la-forward__head, .la-forward.la-on .la-forward__head { animation: la-forward-head 0.85s both; }
.la-forward:hover .la-forward__fx-line, .la-forward.la-on .la-forward__fx-line { animation: la-forward-line 0.85s both; }
.la-forward:hover .la-forward__line, .la-forward.la-on .la-forward__line { animation: la-forward-line-fx 0.85s both; }
@keyframes la-forward-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-forward-line {
  0% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { opacity: 1; stroke-dasharray: 13.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { opacity: 1; stroke-dasharray: 18.08 60; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; stroke-dasharray: 20.28 60; stroke-dashoffset: 0; }
}
@keyframes la-forward-line-fx {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-forward .la-forward__head, .la-forward .la-forward__fx-line, .la-forward .la-forward__line { animation: none !important; } }
`

export function ForwardIcon({ size = 24, animate, className, ...props }: ForwardIconProps) {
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
      className={`la-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-forward__head" d="m15 17 5-5-5-5" />
      <path className="la-forward__line" d="M4 18v-2a4 4 0 0 1 4-4h12" />
      <path className="la-forward__fx-line" d="M4 18v-2a4 4 0 0 1 4-4h14" />
    </svg>
  )
}

export default ForwardIcon
