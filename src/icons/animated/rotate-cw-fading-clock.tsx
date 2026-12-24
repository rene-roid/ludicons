import { type SVGProps } from 'react'

export interface RotateCwFadingClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Later: the arrow winds back, then whirls once round clockwise, and the long hand runs once round the dial with
// it. The same move as rotate-cw; both hands are one path, so two stand-ins take over while the long one turns.
const css = `
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fit, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__spin, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute { opacity: 0; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fit, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fit { animation: la-rotate-cw-fading-clock-fit 0.94s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__spin, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__spin { animation: la-rotate-cw-fading-clock-spin 0.94s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__hands, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__hands { animation: la-rotate-cw-fading-clock-hands 0.94s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-hour { animation: la-rotate-cw-fading-clock-fx-hour 0.94s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-minute, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-minute { animation: la-rotate-cw-fading-clock-fx-minute 0.94s both; }
@keyframes la-rotate-cw-fading-clock-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-hands {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 1; }
}
@keyframes la-rotate-cw-fading-clock-fx-hour {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-fading-clock-fx-minute {
  0%, 6.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.62% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fit, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__spin, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__hands, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute { animation: none !important; } }
`

export function RotateCwFadingClockIcon({ size = 24, animate, className, ...props }: RotateCwFadingClockIconProps) {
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
      className={`la-rotate-cw-fading-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-cw-fading-clock__fit">
        <g className="la-rotate-cw-fading-clock__spin">
          <path d="M12 3a9.75 9.75 0 0 1 6.74 2.74" />
          <path d="M18.74 5.74 21 8" />
          <path d="M21 8V3" />
          <path d="M7.5 19.794c-6-3.464-6-12.124 0-15.588" />
          <path d="M7.5 4.206A9 9 0 0 1 12 3" />
          <path d="M14 20.775A9 9 0 0 1 12 21" />
          <path d="M19 17.656a9 9 0 0 1-1.5 1.456" />
          <path d="M21 12a9 9 0 0 1-.228 2" />
          <path d="M21 8h-5" />
        </g>
        <path className="la-rotate-cw-fading-clock__hands" d="M12 7v5l4 2" />
        <path className="la-rotate-cw-fading-clock__fx-hour" d="m12 12 4 2" />
        <path className="la-rotate-cw-fading-clock__fx-minute" d="M12 7v5" />
      </g>
    </svg>
  )
}

export default RotateCwFadingClockIcon
