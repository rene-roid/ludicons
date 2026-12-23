import type { SVGProps } from 'react'

export interface ClipboardClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time runs out on the sheet: the clock fills up solid like a pie as the time goes round, and at every third of the
// way one more line is entered on the board. The clock is full, the sheet is full, and then both clear for the next
// round.
const css = `
.la-clipboard-clock .la-clipboard-clock__fx-pie { opacity: 0; stroke-linecap: butt; stroke-width: 4.4; }
.la-clipboard-clock .la-clipboard-clock__fx-row1 { opacity: 0; }
.la-clipboard-clock .la-clipboard-clock__fx-row2 { opacity: 0; }
.la-clipboard-clock .la-clipboard-clock__fx-row3 { opacity: 0; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-pie, .la-clipboard-clock.la-on .la-clipboard-clock__fx-pie { animation: la-clipboard-clock-pie 1.3s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row1, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row1 { animation: la-clipboard-clock-row1 1.3s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row2, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row2 { animation: la-clipboard-clock-row2 1.3s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row3, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row3 { animation: la-clipboard-clock-row3 1.3s both; }
@keyframes la-clipboard-clock-pie {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  6% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  60%, 72% { opacity: 1; stroke-dasharray: 1.15 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.15; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.15; }
}
@keyframes la-clipboard-clock-row1 {
  0%, 19.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-clock-row2 {
  0%, 35.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  45%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-clock-row3 {
  0%, 51.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-clock .la-clipboard-clock__fx-pie, .la-clipboard-clock .la-clipboard-clock__fx-row1, .la-clipboard-clock .la-clipboard-clock__fx-row2, .la-clipboard-clock .la-clipboard-clock__fx-row3 { animation: none !important; } }
`

export function ClipboardClockIcon({ size = 24, animate, className, ...props }: ClipboardClockIconProps) {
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
      className={`la-clipboard-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 4h2a2 2 0 0 1 2 2v2.512" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.516" />
      <path className="la-clipboard-clock__fx-row1" pathLength={1} d="M8 10h5.5" />
      <path className="la-clipboard-clock__fx-row2" pathLength={1} d="M8 14h2" />
      <path className="la-clipboard-clock__fx-row3" pathLength={1} d="M8 18h1" />
      <circle cx="17" cy="17" r="5" />
      <path className="la-clipboard-clock__fx-pie" pathLength={1} d="M17 14.8a2.2 2.2 0 0 1 0 4.4 2.2 2.2 0 0 1 0-4.4" />
      <path d="M17 15.5v1.7l1 .625" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardClockIcon
