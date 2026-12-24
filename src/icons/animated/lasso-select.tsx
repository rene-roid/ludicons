import type { SVGProps } from 'react'

export interface LassoSelectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lasso tool: the loop is pulled in to the knot, then swept round to the pointer in one stroke; the pointer clicks, solid, and the
// loop becomes the marching dashes of a selection, like lasso, before it closes up again.
const css = `
.la-lasso-select .la-lasso-select__pointer { transform-box: view-box; transform-origin: 14px 11.34px; }
.la-lasso-select:hover .la-lasso-select__loop, .la-lasso-select.la-on .la-lasso-select__loop { animation: la-lasso-select-loop 1.05s both; }
.la-lasso-select:hover .la-lasso-select__pointer, .la-lasso-select.la-on .la-lasso-select__pointer { animation: la-lasso-select-pointer 1.05s both; }
.la-lasso-select:hover .la-lasso-select__pointer-ink, .la-lasso-select.la-on .la-lasso-select__pointer-ink { animation: la-lasso-select-pointer-ink 1.05s both; }
@keyframes la-lasso-select-loop {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.048%, 22.857% { stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.429% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.524% { stroke-dasharray: .125 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.048% { stroke-dasharray: .03 .095; stroke-dashoffset: -.06; animation-timing-function: linear; }
  80.952% { stroke-dasharray: .03 .095; stroke-dashoffset: -.31; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.429% { stroke-dasharray: .125 0; stroke-dashoffset: -.375; animation-timing-function: steps(1, end); }
  91.524%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-lasso-select-pointer {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.476% { transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.952%, 100% { transform: none; }
}
@keyframes la-lasso-select-pointer-ink {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  50.476% { fill: currentColor; animation-timing-function: steps(1, end); }
  85.714%, 100% { fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-lasso-select .la-lasso-select__loop, .la-lasso-select .la-lasso-select__pointer, .la-lasso-select .la-lasso-select__pointer-ink { animation: none !important; } }
`

export function LassoSelectIcon({ size = 24, animate, className, ...props }: LassoSelectIconProps) {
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
      className={`la-lasso-select${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M7 22a5 5 0 0 1-2-4" />
      <path d="M7 16.93c.96.43 1.96.74 2.99.91" />
      <path className="la-lasso-select__loop" pathLength={1} d="M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2" />
      <circle cx="5" cy="16" r="2" />
      <path className="la-lasso-select__pointer la-lasso-select__pointer-ink" d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" />
    </svg>
  )
}

export default LassoSelectIcon
