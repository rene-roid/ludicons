import { type SVGProps } from 'react'

export interface LassoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Freehand selection: the loop is pulled in to the knot, then swept round again in one stroke; as it closes it
// turns into the marching dashes of a selection, which run round it for a beat before they join up into the
// loop again.
const css = `
.la-lasso:hover .la-lasso__loop, .la-lasso.la-on .la-lasso__loop { animation: la-lasso-loop 0.98s both; }
@keyframes la-lasso-loop {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.41%, 22.45% { stroke-dasharray: .13 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  53.06% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.16% { stroke-dasharray: .125 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.22% { stroke-dasharray: .037 .088; stroke-dashoffset: -.06; animation-timing-function: linear; }
  85.71% { stroke-dasharray: .037 .088; stroke-dashoffset: -.3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.94% { stroke-dasharray: .125 0; stroke-dashoffset: -.375; animation-timing-function: steps(1, end); }
  97.04%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lasso .la-lasso__loop { animation: none !important; } }
`

export function LassoIcon({ size = 24, animate, className, ...props }: LassoIconProps) {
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
      className={`la-lasso${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lasso__loop" pathLength={1} d="M3.704 14.467a10 8 0 1 1 3.115 2.375" />
      <path d="M7 22a5 5 0 0 1-2-3.994" />
      <circle cx="5" cy="16" r="2" />
    </svg>
  )
}

export default LassoIcon
