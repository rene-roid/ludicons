import { type SVGProps } from 'react'

export interface LassoSelectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lasso tool: the loop is pulled half in, then swept round to the pointer in one stroke; the pointer clicks, solid, and the loop
// turns into the marching dashes of a selection, which run round it for a beat before they join up again (same as lasso).
const css = `
.la-lasso-select .la-lasso-select__pointer { transform-box: view-box; transform-origin: 14px 11.34px; }
.la-lasso-select .la-lasso-select__fx-ink { transform-box: view-box; transform-origin: 16.4px 17px; transform: scale(0); }
.la-lasso-select:hover .la-lasso-select__loop, .la-lasso-select.la-on .la-lasso-select__loop { animation: la-lasso-select-loop 0.98s both; }
.la-lasso-select:hover .la-lasso-select__pointer, .la-lasso-select.la-on .la-lasso-select__pointer { animation: la-lasso-select-pointer 0.98s both; }
.la-lasso-select:hover .la-lasso-select__fx-ink, .la-lasso-select.la-on .la-lasso-select__fx-ink { animation: la-lasso-select-ink 0.98s both; }
@keyframes la-lasso-select-loop {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.41%, 22.45% { stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  53.06% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.16% { stroke-dasharray: .1667 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.22% { stroke-dasharray: .05 .1167; stroke-dashoffset: -.06; animation-timing-function: linear; }
  77% { stroke-dasharray: .05 .1167; stroke-dashoffset: -.26; animation-timing-function: cubic-bezier(.2, .2, .5, 1); }
  96.94% { stroke-dasharray: .1667 0; stroke-dashoffset: -.4; animation-timing-function: steps(1, end); }
  97.04%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-lasso-select-pointer {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-lasso-select-ink {
  0%, 48% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-lasso-select .la-lasso-select__loop, .la-lasso-select .la-lasso-select__pointer, .la-lasso-select .la-lasso-select__fx-ink { animation: none !important; } }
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
      <g className="la-lasso-select__pointer">
        <path className="la-lasso-select__fx-ink" fill="currentColor" stroke="none" d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" />
        <path d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" />
      </g>
    </svg>
  )
}

export default LassoSelectIcon
