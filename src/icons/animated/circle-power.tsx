import type { SVGProps } from 'react'

export interface CirclePowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off and on: the power key's upright is pushed down into its arc like a plunger, the button dips 1px and the
// arc goes out, the current running off round its end; the plunger pops back up and a fresh charge races round the arc.
const css = `
.la-circle-power:hover .la-circle-power__button, .la-circle-power.la-on .la-circle-power__button { animation: la-circle-power-dip 1.1s both; }
.la-circle-power:hover .la-circle-power__plunger, .la-circle-power.la-on .la-circle-power__plunger { animation: la-circle-power-press 1.1s both; }
.la-circle-power:hover .la-circle-power__arc, .la-circle-power.la-on .la-circle-power__arc { animation: la-circle-power-power 1.1s both; }
@keyframes la-circle-power-dip {
  0%, 12% { transform: none; animation-timing-function: ease-out; }
  16%, 44% { transform: translateY(1px); animation-timing-function: ease-out; }
  50%, 100% { transform: none; }
}
@keyframes la-circle-power-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15%, 43% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-circle-power-power {
  0%, 15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: step-end; }
  30.1%, 45% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: step-end; }
  45.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-power .la-circle-power__button, .la-circle-power .la-circle-power__plunger, .la-circle-power .la-circle-power__arc { animation: none !important; } }
`

export function CirclePowerIcon({ size = 24, animate, className, ...props }: CirclePowerIconProps) {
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
      className={`la-circle-power${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-power__button">
        <circle cx="12" cy="12" r="10" />
        <path className="la-circle-power__plunger" d="M12 7v4" />
        <path className="la-circle-power__arc" pathLength={1} d="M7.998 9.003a5 5 0 1 0 8-.005" />
      </g>
    </svg>
  )
}

export default CirclePowerIcon
