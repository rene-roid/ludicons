import { type SVGProps } from 'react'

export interface SquareDivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Divided: the sign gathers into one ball in the middle, which splits in two; the halves part to their places above and
// below, slimming down to dots, and the bar shoots out between them.
const css = `
.la-square-divide .la-square-divide__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-divide:hover .la-square-divide__bar, .la-square-divide.la-on .la-square-divide__bar { animation: la-square-divide-bar 0.95s both; }
.la-square-divide:hover .la-square-divide__low, .la-square-divide.la-on .la-square-divide__low { animation: la-square-divide-low 0.95s both; }
.la-square-divide:hover .la-square-divide__high, .la-square-divide.la-on .la-square-divide__high { animation: la-square-divide-high 0.95s both; }
@keyframes la-square-divide-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 38% { transform: scaleX(.25); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  64% { transform: scaleX(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-square-divide-low {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 30% { transform: translate(0px, -4px); stroke-width: 5.6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 62% { transform: translate(0px, 0.4px); stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-square-divide-high {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  25%, 30% { transform: translate(0px, 4px); stroke-width: 5.6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 62% { transform: translate(0px, -0.4px); stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-square-divide .la-square-divide__bar, .la-square-divide .la-square-divide__low, .la-square-divide .la-square-divide__high { animation: none !important; } }
`

export function SquareDivideIcon({ size = 24, animate, className, ...props }: SquareDivideIconProps) {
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
      className={`la-square-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <line className="la-square-divide__bar" x1="8" x2="16" y1="12" y2="12" />
      <line className="la-square-divide__low" x1="12" x2="12" y1="16" y2="16" />
      <line className="la-square-divide__high" x1="12" x2="12" y1="8" y2="8" />
    </svg>
  )
}

export default SquareDivideIcon
