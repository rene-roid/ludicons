import type { SVGProps } from 'react'

export interface StepBackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One frame back: the triangle is drawn back against the bar, takes one clean step left and stops dead, then the bar
// steps after it with a clack and closes the gap; the pair holds that frame, then both ease back into place.
const css = `
.la-step-back__tri { transform-box: view-box; transform-origin: 17px 12px; }
.la-step-back:hover .la-step-back__tri, .la-step-back.la-on .la-step-back__tri { animation: la-step-back-step 1s both; }
.la-step-back:hover .la-step-back__bar, .la-step-back.la-on .la-step-back__bar { animation: la-step-back-follow 1s both; }
@keyframes la-step-back-step {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 29% { transform: translateX(1.6px) scaleX(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 60% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-step-back-follow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 42% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 60% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-step-back .la-step-back__tri, .la-step-back .la-step-back__bar { animation: none !important; } }
`

export function StepBackIcon({ size = 24, animate, className, ...props }: StepBackIconProps) {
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
      className={`la-step-back${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-step-back__tri" d="M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
      <path className="la-step-back__bar" d="M21 20V4" />
    </svg>
  )
}

export default StepBackIcon
