import { type SVGProps } from 'react'

export interface RotateCwClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Later: the arrow winds back and gathers its tail in, then whirls once round clockwise, and the long hand runs
// once round the dial with it. The same move as rotate-cw; both hands are one path, so two stand-ins take over
// while the long one turns.
const css = `
.la-rotate-cw-clock .la-rotate-cw-clock__fit, .la-rotate-cw-clock .la-rotate-cw-clock__spin, .la-rotate-cw-clock .la-rotate-cw-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock .la-rotate-cw-clock__fx-minute { opacity: 0; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fit, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fit { animation: la-rotate-cw-clock-fit 0.94s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__spin, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__spin { animation: la-rotate-cw-clock-spin 0.94s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__trail, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__trail { animation: la-rotate-cw-clock-trail 0.94s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__hands, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__hands { animation: la-rotate-cw-clock-hands 0.94s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fx-hour { animation: la-rotate-cw-clock-fx-hour 0.94s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fx-minute, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fx-minute { animation: la-rotate-cw-clock-fx-minute 0.94s both; }
@keyframes la-rotate-cw-clock-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 42.55% { stroke-dasharray: 0.38 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-rotate-cw-clock-hands {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 1; }
}
@keyframes la-rotate-cw-clock-fx-hour {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-clock-fx-minute {
  0%, 6.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.62% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-clock .la-rotate-cw-clock__fit, .la-rotate-cw-clock .la-rotate-cw-clock__spin, .la-rotate-cw-clock .la-rotate-cw-clock__trail, .la-rotate-cw-clock .la-rotate-cw-clock__hands, .la-rotate-cw-clock .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock .la-rotate-cw-clock__fx-minute { animation: none !important; } }
`

export function RotateCwClockIcon({ size = 24, animate, className, ...props }: RotateCwClockIconProps) {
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
      className={`la-rotate-cw-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-cw-clock__fit">
        <g className="la-rotate-cw-clock__spin">
          <path d="M16 8h5V3" />
          <path className="la-rotate-cw-clock__trail" pathLength={1} d="m21 8-2.3-2.3A9.7 9.7 0 0 0 12 3a9 9 0 1 0 9 9" />
        </g>
        <path className="la-rotate-cw-clock__hands" d="M12 7v5l4 2" />
        <path className="la-rotate-cw-clock__fx-hour" d="m12 12 4 2" />
        <path className="la-rotate-cw-clock__fx-minute" d="M12 7v5" />
      </g>
    </svg>
  )
}

export default RotateCwClockIcon
