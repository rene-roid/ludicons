import type { SVGProps } from 'react'

export interface ClipboardClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filling in the time sheet: the clock runs in three rushes, and each one enters another line on the board beside
// it. The full sheet is held for a moment, then it is wiped for the next day.
const css = `
.la-clipboard-clock .la-clipboard-clock__fx-long { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-clipboard-clock .la-clipboard-clock__fx-short { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-clipboard-clock .la-clipboard-clock__fx-row1 { opacity: 0; }
.la-clipboard-clock .la-clipboard-clock__fx-row2 { opacity: 0; }
.la-clipboard-clock .la-clipboard-clock__fx-row3 { opacity: 0; }
.la-clipboard-clock:hover .la-clipboard-clock__hands, .la-clipboard-clock.la-on .la-clipboard-clock__hands { animation: la-clipboard-clock-hands 1.25s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-long, .la-clipboard-clock.la-on .la-clipboard-clock__fx-long { animation: la-clipboard-clock-long 1.25s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-short, .la-clipboard-clock.la-on .la-clipboard-clock__fx-short { animation: la-clipboard-clock-short 1.25s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row1, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row1 { animation: la-clipboard-clock-row1 1.25s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row2, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row2 { animation: la-clipboard-clock-row2 1.25s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-row3, .la-clipboard-clock.la-on .la-clipboard-clock__fx-row3 { animation: la-clipboard-clock-row3 1.25s both; }
@keyframes la-clipboard-clock-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 1; }
}
@keyframes la-clipboard-clock-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { opacity: 1; transform: rotate(240deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { opacity: 1; transform: rotate(480deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  66.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clipboard-clock-short {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { opacity: 1; transform: rotate(120deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { opacity: 1; transform: rotate(240deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  66.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@keyframes la-clipboard-clock-row1 {
  0%, 11.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-clock-row2 {
  0%, 33.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  47%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-clock-row3 {
  0%, 55.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  69%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-clock .la-clipboard-clock__hands, .la-clipboard-clock .la-clipboard-clock__fx-long, .la-clipboard-clock .la-clipboard-clock__fx-short, .la-clipboard-clock .la-clipboard-clock__fx-row1, .la-clipboard-clock .la-clipboard-clock__fx-row2, .la-clipboard-clock .la-clipboard-clock__fx-row3 { animation: none !important; } }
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
      <path className="la-clipboard-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-clipboard-clock__fx-long" d="M17 15v2.2" />
      <path className="la-clipboard-clock__fx-short" d="M17 17.2l1 .625" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardClockIcon
