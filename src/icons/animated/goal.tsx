import { type SVGProps, useId } from 'react'

export interface GoalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hole in one: a golf ball comes sailing in, bounces once on the green and drops into the hole at the foot of the
// flag; the rings ripple out from it and the flag turns solid and jumps for joy.
const css = `
.la-goal { overflow: visible; }
.la-goal .la-goal__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-goal .la-goal__flag { transform-box: view-box; transform-origin: 12px 13px; }
.la-goal .la-goal__fx-pennant { opacity: 0; }
.la-goal:hover .la-goal__fx-ball, .la-goal.la-on .la-goal__fx-ball { animation: la-goal-ball 1.2s both; }
.la-goal:hover .la-goal__inner, .la-goal.la-on .la-goal__inner { animation: la-goal-inner 1.2s both; }
.la-goal:hover .la-goal__outer, .la-goal.la-on .la-goal__outer { animation: la-goal-outer 1.2s both; }
.la-goal:hover .la-goal__flag, .la-goal.la-on .la-goal__flag { animation: la-goal-cheer 1.2s both; }
.la-goal:hover .la-goal__fx-pennant, .la-goal.la-on .la-goal__fx-pennant { animation: la-goal-pennant 1.2s steps(1, end) both; }
@keyframes la-goal-ball {
  0% { opacity: 0; transform: translate(-5px, -2px) scale(1.3); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translate(-5px, -2px) scale(1.3); animation-timing-function: cubic-bezier(.3, .6, .6, 1); }
  11.67% { opacity: 1; transform: translate(1px, -7px) scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .8, .5); }
  26.67% { opacity: 1; transform: translate(8.6px, 8.2px) scale(1); animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  35.83% { opacity: 1; transform: translate(9.2px, 2.6px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .8, .5); }
  47.5% { opacity: 1; transform: translate(11.4px, 12.4px) scale(0.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.5% { opacity: 1; transform: translate(12px, 13.5px) scale(0.2); animation-timing-function: steps(1, end); }
  52.58% { opacity: 0; transform: translate(12px, 13.5px) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-5px, -2px) scale(1.3); }
}
@keyframes la-goal-inner {
  0% { stroke-width: 2; animation-timing-function: linear; }
  51.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { stroke-width: 3.2; animation-timing-function: linear; }
  60.83% { stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-width: 2; }
}
@keyframes la-goal-outer {
  0% { stroke-width: 2; animation-timing-function: linear; }
  58.33% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { stroke-width: 3.2; animation-timing-function: linear; }
  67.5% { stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-width: 2; }
}
@keyframes la-goal-cheer {
  0% { transform: none; animation-timing-function: linear; }
  52.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  69.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.67% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.33% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-goal-pennant {
  0% { opacity: 0; }
  53.33% { opacity: 1; }
  88.33% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-goal .la-goal__fx-ball, .la-goal .la-goal__inner, .la-goal .la-goal__outer, .la-goal .la-goal__flag, .la-goal .la-goal__fx-pennant { animation: none !important; } }
`

export function GoalIcon({ size = 24, animate, className, ...props }: GoalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-goal-clear-${uid}`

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
      className={`la-goal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="-12" y="-14" width="48" height="50">
          <rect x="-12" y="-14" width="48" height="50" fill="white" stroke="none" />
          <circle className="la-goal__fx-ball" fill="black" stroke="none" r="3.3" />
        </mask>
      </defs>
      <g className="la-goal__flag">
        <path d="M12 13V2l8 4-8 4" />
        <path className="la-goal__fx-pennant" fill="currentColor" d="M12 2l8 4-8 4z" />
      </g>
      <g mask={`url(#${clearId})`}>
        <path className="la-goal__outer" d="M20.561 10.222a9 9 0 1 1-12.55-5.29" />
        <path className="la-goal__inner" d="M8.002 9.997a5 5 0 1 0 8.9 2.02" />
      </g>
      <circle className="la-goal__fx-ball" fill="currentColor" stroke="none" r="2" />
    </svg>
  )
}

export default GoalIcon
