import type { SVGProps } from 'react'

export interface FolderClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Folder history: the clock's hands run back a full turn as the folder's outline breaks up into dashes, then they sweep forward
// and draw the folder in again, all the way round (as in user-clock and file-clock).
const css = `
.la-folder-clock__hands { transform-box: view-box; transform-origin: 17px 17px; }
.la-folder-clock__fx-drawn { opacity: 0; }
.la-folder-clock:hover .la-folder-clock__hands, .la-folder-clock.la-on .la-folder-clock__hands { animation: la-folder-clock-hands 1s both; }
.la-folder-clock:hover .la-folder-clock__outline, .la-folder-clock.la-on .la-folder-clock__outline { animation: la-folder-clock-outline 1s both; }
.la-folder-clock:hover .la-folder-clock__fx-drawn, .la-folder-clock.la-on .la-folder-clock__fx-drawn { animation: la-folder-clock-drawn 1s both; }
@keyframes la-folder-clock-hands {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24% { transform: rotate(-360deg) scale(1.45); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.35, .1, .6, .95); }
  88% { transform: rotate(0deg) scale(1.45); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-folder-clock-outline {
  0% { stroke-width: 2px; stroke-dasharray: 2.01 0; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  20%, 88% { stroke-width: 1.8px; stroke-dasharray: .42 1.58; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@keyframes la-folder-clock-drawn {
  0%, 24% { opacity: 0; stroke-dasharray: 22.92 80; stroke-dashoffset: 22.42; animation-timing-function: steps(1, end); }
  24.1% { opacity: 1; stroke-dasharray: 22.92 80; stroke-dashoffset: 22.42; animation-timing-function: cubic-bezier(.35, .1, .6, .95); }
  88% { opacity: 1; stroke-dasharray: 22.92 80; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 22.92 80; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-clock .la-folder-clock__hands, .la-folder-clock .la-folder-clock__outline, .la-folder-clock .la-folder-clock__fx-drawn { animation: none !important; } }
`

export function FolderClockIcon({ size = 24, animate, className, ...props }: FolderClockIconProps) {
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
      className={`la-folder-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-folder-clock__outline" pathLength={22.42} d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
      <path className="la-folder-clock__fx-drawn" pathLength={22.42} d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
      <path className="la-folder-clock__hands" d="M17 15.5v1.7l1 .625" />
      <circle cx="17" cy="17" r="5" />
    </svg>
  )
}

export default FolderClockIcon
