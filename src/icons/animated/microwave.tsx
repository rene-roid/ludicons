import { type SVGProps, useId } from 'react'

export interface MicrowaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mug cake: the light comes on behind the door, the cake rises over its rim and the bar at the side counts down to nothing; ding ding,
// the oven jumps for joy with its light flashing, and the timer winds back up.
const css = `
.la-microwave { overflow: visible; }
.la-microwave .la-microwave__puff { transform-box: view-box; transform-origin: 10px 12.6px; }
.la-microwave .la-microwave__fx-light, .la-microwave .la-microwave__fx-ding { opacity: 0; }
.la-microwave:hover .la-microwave__fx-light, .la-microwave.la-on .la-microwave__fx-light { animation: la-microwave-light 1.2s both; }
.la-microwave:hover .la-microwave__puff, .la-microwave.la-on .la-microwave__puff { animation: la-microwave-puff 1.2s both; }
.la-microwave:hover .la-microwave__timer, .la-microwave.la-on .la-microwave__timer { animation: la-microwave-timer 1.2s both; }
.la-microwave:hover .la-microwave__fx-ding, .la-microwave.la-on .la-microwave__fx-ding { animation: la-microwave-ding 1.2s both; }
.la-microwave:hover .la-microwave__box, .la-microwave.la-on .la-microwave__box { animation: la-microwave-box 1.2s both; }
@keyframes la-microwave-light {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  51.7% { opacity: 0; animation-timing-function: steps(1, end); }
  58.3% { opacity: 1; animation-timing-function: steps(1, end); }
  66.7% { opacity: 0; animation-timing-function: steps(1, end); }
  73.3% { opacity: 1; animation-timing-function: steps(1, end); }
  85% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-microwave-puff {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.5% { transform: scale(1, .25); }
  7.5% { transform: scale(1, .25); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  48.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-microwave-timer {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  5% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  51.7% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  79.2% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.3% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-microwave-ding {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; animation-timing-function: steps(1, end); }
  61.7% { opacity: 0; animation-timing-function: steps(1, end); }
  67.5% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-microwave-box {
  0% { transform: none; }
  51.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.3% { transform: none; animation-timing-function: steps(1, end); }
  66.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.3% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-microwave .la-microwave__fx-light, .la-microwave .la-microwave__puff, .la-microwave .la-microwave__timer, .la-microwave .la-microwave__fx-ding, .la-microwave .la-microwave__box { animation: none !important; } }
`

export function MicrowaveIcon({ size = 24, animate, className, ...props }: MicrowaveIconProps) {
  const id = `la-microwave-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-microwave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cake`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path d="M8.2 12.3h3.6l-.4 2.5H8.6z" fill="#000" />
          <path className="la-microwave__puff" d="M7.3 12.5a2.7 3.1 0 0 1 5.4 0z" fill="#000" />
        </mask>
      </defs>
      <g className="la-microwave__box">
        <rect width="20" height="15" x="2" y="4" rx="2" />
        <rect width="8" height="7" x="6" y="8" rx="1" />
        <path className="la-microwave__timer" pathLength={1} d="M18 8v7" />
        <path d="M6 19v2" />
        <path d="M18 19v2" />
        <g mask={`url(#${id}-cake)`}>
          <rect className="la-microwave__fx-light" width="8" height="7" x="6" y="8" rx="1" fill="currentColor" stroke="none" />
        </g>
        <path className="la-microwave__fx-ding" d="M12 .4v-3" />
        <path className="la-microwave__fx-ding" d="M6.6.5 5-2" />
        <path className="la-microwave__fx-ding" d="M17.4.5 19-2" />
      </g>
    </svg>
  )
}

export default MicrowaveIcon
