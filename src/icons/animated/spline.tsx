import type { SVGProps } from 'react'

export interface SplineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The top anchor point is picked (it turns solid), dragged down and in with the curve following, then put back.
// The curve and the anchor sit in one group that turns and shrinks about the other anchor; weight and dot size are kept.
const css = `
.la-spline .la-spline__arm { transform-box: view-box; transform-origin: 5px 19px; }
.la-spline .la-spline__anchor { transform-box: fill-box; transform-origin: center; }
.la-spline:hover .la-spline__arm, .la-spline.la-on .la-spline__arm { animation: la-spline-drag 1.1s both; }
.la-spline:hover .la-spline__curve, .la-spline.la-on .la-spline__curve { animation: la-spline-weight 1.1s both; }
.la-spline:hover .la-spline__anchor, .la-spline.la-on .la-spline__anchor { animation: la-spline-keep 1.1s both, la-spline-pick 1.1s both; }
@keyframes la-spline-drag {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: rotate(33.69deg) scale(.773); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-spline-weight {
  0%, 8% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { stroke-width: 2.589; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { stroke-width: 2; }
}
@keyframes la-spline-keep {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: scale(1.294); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-spline-pick {
  0% { fill: none; animation-timing-function: steps(1, end); }
  5% { fill: currentColor; animation-timing-function: steps(1, end); }
  88%, 100% { fill: none; }
}
@media (prefers-reduced-motion: reduce) { .la-spline .la-spline__arm, .la-spline .la-spline__curve, .la-spline .la-spline__anchor { animation: none !important; } }
`

export function SplineIcon({ size = 24, animate, className, ...props }: SplineIconProps) {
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
      className={`la-spline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-spline__arm">
        <circle className="la-spline__anchor" cx="19" cy="5" r="2" />
        <path className="la-spline__curve" d="M5 17A12 12 0 0 1 17 5" />
      </g>
      <circle cx="5" cy="19" r="2" />
    </svg>
  )
}

export default SplineIcon
