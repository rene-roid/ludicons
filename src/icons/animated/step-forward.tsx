import type { SVGProps } from 'react'

export interface StepForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One frame forward: the triangle is drawn back against the bar, takes one clean step right and stops dead, then the bar
// steps after it with a clack and closes the gap; the pair holds that frame, then both ease back into place.
const css = `
.la-step-forward__tri { transform-box: view-box; transform-origin: 7px 12px; }
.la-step-forward:hover .la-step-forward__tri, .la-step-forward.la-on .la-step-forward__tri { animation: la-step-forward-step 1s both; }
.la-step-forward:hover .la-step-forward__bar, .la-step-forward.la-on .la-step-forward__bar { animation: la-step-forward-follow 1s both; }
@keyframes la-step-forward-step {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 29% { transform: translateX(-1.6px) scaleX(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 60% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-step-forward-follow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 42% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 60% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-step-forward .la-step-forward__tri, .la-step-forward .la-step-forward__bar { animation: none !important; } }
`

export function StepForwardIcon({ size = 24, animate, className, ...props }: StepForwardIconProps) {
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
      className={`la-step-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-step-forward__tri" d="M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
      <path className="la-step-forward__bar" d="M3 4v16" />
    </svg>
  )
}

export default StepForwardIcon
