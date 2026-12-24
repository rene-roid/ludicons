import { type SVGProps, useId } from 'react'

export interface MicrowaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A muffin: the light comes on behind the door, which fills up as you lean in to look; the dough rises over the
// rim of its paper case and puffs up big and round while the bar at the side counts down to nothing; ding ding,
// the oven jumps for joy, and the light goes out.
const css = `
.la-microwave { overflow: visible; }
.la-microwave .la-microwave__puff { transform-box: view-box; transform-origin: 9.7px 13px; }
.la-microwave .la-microwave__fx-oven { transform-box: view-box; transform-origin: 9.7px 11.5px; }
.la-microwave .la-microwave__fx-oven, .la-microwave .la-microwave__fx-ding { opacity: 0; }
.la-microwave:hover .la-microwave__window, .la-microwave.la-on .la-microwave__window { animation: la-microwave-window 1.3s both; }
.la-microwave:hover .la-microwave__fx-oven, .la-microwave.la-on .la-microwave__fx-oven { animation: la-microwave-show-oven 1.3s both; }
.la-microwave:hover .la-microwave__puff, .la-microwave.la-on .la-microwave__puff { animation: la-microwave-puff 1.3s both; }
.la-microwave:hover .la-microwave__timer, .la-microwave.la-on .la-microwave__timer { animation: la-microwave-timer 1.3s both; }
.la-microwave:hover .la-microwave__fx-ding, .la-microwave.la-on .la-microwave__fx-ding { animation: la-microwave-show-ding 1.3s both; }
.la-microwave:hover .la-microwave__box, .la-microwave.la-on .la-microwave__box { animation: la-microwave-box 1.3s both; }
@keyframes la-microwave-window {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.615% { opacity: 0; animation-timing-function: steps(1, end); }
  86.154%, 100% { opacity: 1; }
}
@keyframes la-microwave-show-oven {
  0% { opacity: 0; transform: scale(.82); animation-timing-function: steps(1, end); }
  4.615% { opacity: 1; transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.846% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.154% { opacity: 1; transform: scale(.82); animation-timing-function: steps(1, end); }
  86.231%, 100% { opacity: 0; transform: none; }
}
@keyframes la-microwave-puff {
  0% { transform: scale(.74, .14); animation-timing-function: linear; }
  12.308% { transform: scale(.74, .14); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  47.692%, 100% { transform: none; }
}
@keyframes la-microwave-timer {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.154% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.231% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: linear; }
  80% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.308%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-microwave-show-ding {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  58.462% { opacity: 0; animation-timing-function: steps(1, end); }
  63.846% { opacity: 1; animation-timing-function: steps(1, end); }
  73.077%, 100% { opacity: 0; }
}
@keyframes la-microwave-box {
  0% { transform: none; animation-timing-function: linear; }
  49.231% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.615% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: none; animation-timing-function: linear; }
  63.077% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.462% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.846%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-microwave .la-microwave__window, .la-microwave .la-microwave__fx-oven, .la-microwave .la-microwave__puff, .la-microwave .la-microwave__timer, .la-microwave .la-microwave__fx-ding, .la-microwave .la-microwave__box { animation: none !important; } }
`

export function MicrowaveIcon({ size = 24, animate, className, ...props }: MicrowaveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-microwave-muffin-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M6.9 12.9h5.6l-.7 3H7.6z" />
          <path className="la-microwave__puff" fill="#000" stroke="none" d="M6.5 12.9a1.3 1.3 0 0 1-.4-2.5 3.7 3.7 0 0 1 7.2 0 1.3 1.3 0 0 1-.4 2.5z" />
          <path stroke="#fff" strokeWidth=".7" d="M8.8 13.8v2.2M10.6 13.8v2.2" />
        </mask>
      </defs>
      <g className="la-microwave__box">
        <rect width="20" height="15" x="2" y="4" rx="2" />
        <rect className="la-microwave__window" width="8" height="7" x="6" y="8" rx="1" />
        <path className="la-microwave__timer" pathLength={1} d="M18 8v7" />
        <path d="M6 19v2" />
        <path d="M18 19v2" />
        <g mask={`url(#la-microwave-muffin-${uid})`}>
          <rect className="la-microwave__fx-oven" x="4.3" y="6.3" width="10.8" height="10.4" rx="1.7" fill="currentColor" stroke="none" />
        </g>
        <path className="la-microwave__fx-ding" d="M12 .4v-3" />
        <path className="la-microwave__fx-ding" d="M6.6.5 5-2" />
        <path className="la-microwave__fx-ding" d="M17.4.5 19-2" />
      </g>
    </svg>
  )
}

export default MicrowaveIcon
