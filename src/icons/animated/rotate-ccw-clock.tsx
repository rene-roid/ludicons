import { type SVGProps } from 'react'

export interface RotateCcwClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Back in time: the arrow winds back and gathers its tail in, then whirls once round anticlockwise, and the long
// hand runs once round the dial with it. The same move as rotate-ccw; both hands are one path, so two stand-ins
// take over while the long one turns.
const css = `
.la-rotate-ccw-clock .la-rotate-ccw-clock__fit, .la-rotate-ccw-clock .la-rotate-ccw-clock__spin, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute { opacity: 0; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fit, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fit { animation: la-rotate-ccw-clock-fit 0.94s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__spin, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__spin { animation: la-rotate-ccw-clock-spin 0.94s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__trail, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__trail { animation: la-rotate-ccw-clock-trail 0.94s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__hands, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__hands { animation: la-rotate-ccw-clock-hands 0.94s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fx-hour { animation: la-rotate-ccw-clock-fx-hour 0.94s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fx-minute, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fx-minute { animation: la-rotate-ccw-clock-fx-minute 0.94s both; }
@keyframes la-rotate-ccw-clock-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-rotate-ccw-clock-hands {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 1; }
}
@keyframes la-rotate-ccw-clock-fx-hour {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; }
}
@keyframes la-rotate-ccw-clock-fx-minute {
  0%, 6.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.62% { opacity: 1; transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw-clock .la-rotate-ccw-clock__fit, .la-rotate-ccw-clock .la-rotate-ccw-clock__spin, .la-rotate-ccw-clock .la-rotate-ccw-clock__trail, .la-rotate-ccw-clock .la-rotate-ccw-clock__hands, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute { animation: none !important; } }
`

export function RotateCcwClockIcon({ size = 24, animate, className, ...props }: RotateCcwClockIconProps) {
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
      className={`la-rotate-ccw-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-ccw-clock__fit">
        <g className="la-rotate-ccw-clock__spin">
          <path className="la-rotate-ccw-clock__trail" pathLength={1} d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </g>
        <path className="la-rotate-ccw-clock__hands" d="M12 7v5l4 2" />
        <path className="la-rotate-ccw-clock__fx-hour" d="m12 12 4 2" />
        <path className="la-rotate-ccw-clock__fx-minute" d="M12 7v5" />
      </g>
    </svg>
  )
}

export default RotateCcwClockIcon
