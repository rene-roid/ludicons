import type { SVGProps } from 'react'

export interface FileClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// File history: the clock's hands run back a full turn as the page's outline breaks up into dashes, then they sweep forward and
// draw the page in again, all the way round (as in user-clock).
const css = `
.la-file-clock__hands { transform-box: view-box; transform-origin: 7px 17px; }
.la-file-clock__fx-drawn { opacity: 0; }
.la-file-clock:hover .la-file-clock__hands, .la-file-clock.la-on .la-file-clock__hands { animation: la-file-clock-hands 1s both; }
.la-file-clock:hover .la-file-clock__outline, .la-file-clock.la-on .la-file-clock__outline { animation: la-file-clock-outline 1s both; }
.la-file-clock:hover .la-file-clock__fx-drawn, .la-file-clock.la-on .la-file-clock__fx-drawn { animation: la-file-clock-drawn 1s both; }
@keyframes la-file-clock-hands {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24% { transform: rotate(-360deg) scale(1.45); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.35, .1, .6, .95); }
  88% { transform: rotate(0deg) scale(1.45); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-file-clock-outline {
  0% { stroke-width: 2px; stroke-dasharray: 2.01 0; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  20%, 88% { stroke-width: 1.8px; stroke-dasharray: .42 1.58; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@keyframes la-file-clock-drawn {
  0%, 24% { opacity: 0; stroke-dasharray: 22.92 80; stroke-dashoffset: -22.42; animation-timing-function: steps(1, end); }
  24.1% { opacity: 1; stroke-dasharray: 22.92 80; stroke-dashoffset: -22.42; animation-timing-function: cubic-bezier(.35, .1, .6, .95); }
  88% { opacity: 1; stroke-dasharray: 22.92 80; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 22.92 80; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-clock .la-file-clock__hands, .la-file-clock .la-file-clock__outline, .la-file-clock .la-file-clock__fx-drawn { animation: none !important; } }
`

export function FileClockIcon({ size = 24, animate, className, ...props }: FileClockIconProps) {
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
      className={`la-file-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-file-clock__outline" pathLength={22.42} d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
      <path className="la-file-clock__fx-drawn" pathLength={22.42} d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-clock__hands" d="M7 15.5v1.7l1 .625" />
      <circle cx="7" cy="17" r="5" />
    </svg>
  )
}

export default FileClockIcon
