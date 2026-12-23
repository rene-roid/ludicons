import type { SVGProps } from 'react'

export interface FileClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time on record: the page is tipped back and slapped down while the clock's hands race, the long one twice round and
// the short one once on the same easing, and brake onto the time.
// Lucide draws both hands as one path, so it is hidden while two stand-ins do the turning; the long one reaches
// out a little while it runs, so the race can be seen.
const css = `
.la-file-clock__fx-minute, .la-file-clock__fx-hour { transform-box: view-box; transform-origin: 7px 17.2px; }
.la-file-clock__fx-minute, .la-file-clock__fx-hour { opacity: 0; }
.la-file-clock__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-clock:hover .la-file-clock__page, .la-file-clock.la-on .la-file-clock__page { animation: la-file-clock-handle 1s both; }
.la-file-clock:hover .la-file-clock__hands, .la-file-clock.la-on .la-file-clock__hands { animation: la-file-clock-off 1s both; }
.la-file-clock:hover .la-file-clock__fx-minute, .la-file-clock.la-on .la-file-clock__fx-minute { animation: la-file-clock-minute 1s both, la-file-clock-reach 1s both, la-file-clock-on 1s both; }
.la-file-clock:hover .la-file-clock__fx-hour, .la-file-clock.la-on .la-file-clock__fx-hour { animation: la-file-clock-hour 1s both, la-file-clock-on 1s both; }
@keyframes la-file-clock-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-clock-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  94%, 100% { transform: rotate(720deg); }
}
@keyframes la-file-clock-reach {
  0% { stroke-dasharray: .68 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  14%, 76% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  94%, 100% { stroke-dasharray: .68 2; stroke-dashoffset: 0; }
}
@keyframes la-file-clock-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  94%, 100% { transform: rotate(360deg); }
}
@keyframes la-file-clock-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-file-clock-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-clock .la-file-clock__page, .la-file-clock .la-file-clock__hands, .la-file-clock .la-file-clock__fx-minute, .la-file-clock .la-file-clock__fx-hour { animation: none !important; } }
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
        <path className="la-file-clock__hands" d="M7 15.5v1.7l1 .625" />
        <path className="la-file-clock__fx-hour" d="m7 17.2 1 .625" />
        <path className="la-file-clock__fx-minute" pathLength={1} d="M7 17.2v-2.5" />
        <circle cx="7" cy="17" r="5" />
      </g>
    </svg>
  )
}

export default FileClockIcon
