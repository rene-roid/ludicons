import { type SVGProps } from 'react'

export interface CircleDivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Divided: the sign gathers into one ball in the middle, which splits in two; the halves part to their places above and
// below, slimming down to dots, and the bar shoots out between them.
const css = `
.la-circle-divide .la-circle-divide__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-divide:hover .la-circle-divide__bar, .la-circle-divide.la-on .la-circle-divide__bar { animation: la-circle-divide-bar 0.95s both; }
.la-circle-divide:hover .la-circle-divide__low, .la-circle-divide.la-on .la-circle-divide__low { animation: la-circle-divide-low 0.95s both; }
.la-circle-divide:hover .la-circle-divide__high, .la-circle-divide.la-on .la-circle-divide__high { animation: la-circle-divide-high 0.95s both; }
@keyframes la-circle-divide-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 38% { transform: scaleX(.25); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  64% { transform: scaleX(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-circle-divide-low {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 30% { transform: translate(0px, -4px); stroke-width: 5.6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 62% { transform: translate(0px, 0.4px); stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-circle-divide-high {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 30% { transform: translate(0px, 4px); stroke-width: 5.6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 62% { transform: translate(0px, -0.4px); stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-divide .la-circle-divide__bar, .la-circle-divide .la-circle-divide__low, .la-circle-divide .la-circle-divide__high { animation: none !important; } }
`

export function CircleDivideIcon({ size = 24, animate, className, ...props }: CircleDivideIconProps) {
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
      className={`la-circle-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-divide__bar" x1="8" x2="16" y1="12" y2="12" />
      <line className="la-circle-divide__low" x1="12" x2="12" y1="16" y2="16" />
      <line className="la-circle-divide__high" x1="12" x2="12" y1="8" y2="8" />
    </svg>
  )
}

export default CircleDivideIcon
