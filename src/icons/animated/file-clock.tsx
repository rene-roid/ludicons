import type { SVGProps } from 'react'

export interface FileClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time's up: a dark wedge sweeps clockwise round the dial like a kitchen timer while the page is tipped back, the dial is
// full as the page is slapped down, and the wedge then runs out the same way round, leaving the hands.
const css = `
.la-file-clock__fx-time { transform-box: view-box; transform-origin: 7px 17px; transform: rotate(-90deg); opacity: 0; }
.la-file-clock__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-clock:hover .la-file-clock__page, .la-file-clock.la-on .la-file-clock__page { animation: la-file-clock-handle 1s both; }
.la-file-clock:hover .la-file-clock__fx-time, .la-file-clock.la-on .la-file-clock__fx-time { animation: la-file-clock-time 1s both; }
@keyframes la-file-clock-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-clock-time {
  0% { opacity: 1; stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  39.9% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40%, 49.9% { opacity: 1; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-clock .la-file-clock__page, .la-file-clock .la-file-clock__fx-time { animation: none !important; } }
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
      <g className="la-file-clock__page">
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
        <path d="M7 15.5v1.7l1 .625" />
        <circle className="la-file-clock__fx-time" pathLength={1} cx="7" cy="17" r="2.2" strokeWidth={4.4} strokeLinecap="butt" />
        <circle cx="7" cy="17" r="5" />
      </g>
    </svg>
  )
}

export default FileClockIcon
