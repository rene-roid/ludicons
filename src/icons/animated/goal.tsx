import { type SVGProps, useId } from 'react'

export interface GoalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Goal reached: the flag is pulled up out of the target and planted hard in the middle, solid; the blow runs
// outward through the rings, the inner one and then the outer one, and the ink runs out through the tip of the
// flag. The flag leaves the frame at the top on purpose.
const css = `
.la-goal .la-goal__fx-ink { opacity: 0; }
.la-goal .la-goal, .la-goal { overflow: visible; }
.la-goal:hover .la-goal__flag, .la-goal.la-on .la-goal__flag { animation: la-goal-flag 0.95s both; }
.la-goal:hover .la-goal__fx-ink, .la-goal.la-on .la-goal__fx-ink { animation: la-goal-ink 0.95s both; }
.la-goal:hover .la-goal__inner, .la-goal.la-on .la-goal__inner { animation: la-goal-inner 0.95s both; }
.la-goal:hover .la-goal__outer, .la-goal.la-on .la-goal__outer { animation: la-goal-outer 0.95s both; }
@keyframes la-goal-flag {
  0%, 2.11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.42%, 33.68% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.26%, 100% { transform: none; }
}
@keyframes la-goal-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.68% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { opacity: 1; transform: translate(9px, 0px); animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 0; transform: translate(9px, 0px); }
}
@keyframes la-goal-inner {
  0%, 45.26% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.05%, 52.63% { stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.37%, 100% { stroke-width: 2px; }
}
@keyframes la-goal-outer {
  0%, 55.79% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.16%, 68.42% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-goal .la-goal__flag, .la-goal .la-goal__fx-ink, .la-goal .la-goal__inner, .la-goal .la-goal__outer { animation: none !important; } }
`

export function GoalIcon({ size = 24, animate, className, ...props }: GoalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clothId = `la-goal-cloth-${uid}`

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
        <clipPath id={clothId}>
          <path d="M12 2l8 4-8 4z" />
        </clipPath>
      </defs>
      <g className="la-goal__flag">
        <path d="M12 13V2l8 4-8 4" />
        <g clipPath={`url(#${clothId})`}>
          <path className="la-goal__fx-ink" fill="currentColor" stroke="none" d="M12 1h9v10h-9z" />
        </g>
      </g>
      <path className="la-goal__outer" d="M20.561 10.222a9 9 0 1 1-12.55-5.29" />
      <path className="la-goal__inner" d="M8.002 9.997a5 5 0 1 0 8.9 2.02" />
    </svg>
  )
}

export default GoalIcon
