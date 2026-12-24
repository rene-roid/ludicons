import { type SVGProps, useId } from 'react'

export interface SquareActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the monitor: the screen is switched on and lights up from the middle, solid black, with the heartbeat in
// white, and the trace runs along, beat after beat after beat; then it is switched off, the picture collapses into
// a line, and the last beat stays on the glass.
const css = `
.la-square-activity .la-square-activity__fx-glow { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-activity .la-square-activity__fx-glow { opacity: 0; }
.la-square-activity:hover .la-square-activity__fx-glow, .la-square-activity.la-on .la-square-activity__fx-glow { animation: la-square-activity-show-glow 1.4s both; }
.la-square-activity:hover .la-square-activity__run, .la-square-activity.la-on .la-square-activity__run { animation: la-square-activity-run 1.4s both; }
.la-square-activity:hover .la-square-activity__beat, .la-square-activity.la-on .la-square-activity__beat { animation: la-square-activity-beat 1.4s both; }
@keyframes la-square-activity-show-glow {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.143% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.571% { opacity: 1; transform: none; animation-timing-function: linear; }
  84.286% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.857% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  92.929%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-activity-run {
  0% { transform: none; animation-timing-function: linear; }
  12.143% { transform: none; animation-timing-function: cubic-bezier(.2, 0, .7, 1); }
  85% { transform: translateX(-36px); animation-timing-function: steps(1, end); }
  92.929%, 100% { transform: none; }
}
@keyframes la-square-activity-beat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.143% { opacity: 0; animation-timing-function: steps(1, end); }
  92.929%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-square-activity .la-square-activity__fx-glow, .la-square-activity .la-square-activity__run, .la-square-activity .la-square-activity__beat { animation: none !important; } }
`

export function SquareActivityIcon({ size = 24, animate, className, ...props }: SquareActivityIconProps) {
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
      className={`la-square-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-activity-trace-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-square-activity__run" stroke="#000" strokeWidth="2.2" d="M53 12h-2l-2 5-2-10-2 5h-4h-2l-2 5-2-10-2 5h-4h-2l-2 5-2-10-2 5h-4h-2l-2 5-2-10-2 5h-4h-2l-2 5-2-10-2 5h-4" />
        </mask>
      </defs>
      <g mask={`url(#la-square-activity-trace-${uid})`}>
        <rect className="la-square-activity__fx-glow" width="18" height="18" x="3" y="3" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-activity__beat" d="M17 12h-2l-2 5-2-10-2 5H7" />
    </svg>
  )
}

export default SquareActivityIcon
