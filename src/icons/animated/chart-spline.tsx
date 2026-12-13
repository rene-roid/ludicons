import type { SVGProps } from 'react'

export interface ChartSplineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reading the curve: a solid marker pops up on the start of the curve and runs along it like a hover readout, climbing
// the hump, pausing on the peak, dropping through the dip and climbing to the end, where it shrinks away.
// The marker rides the curve with offset-path (the same curve in absolute coordinates).
const css = `
.la-chart-spline .la-chart-spline__fx-dot {
  offset-path: path('M7 16C7.5 14 8.5 9 11 9C13 9 13 12 15 12C17.5 12 19.5 7 20 5');
  offset-rotate: 0deg; offset-anchor: 0 0; transform-box: view-box; transform-origin: 0 0; transform: scale(0);
}
.la-chart-spline:hover .la-chart-spline__fx-dot, .la-chart-spline.la-on .la-chart-spline__fx-dot { animation: la-chart-spline-pop 1.1s both, la-chart-spline-run 1.1s both; }
@keyframes la-chart-spline-pop {
  0%, 4% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 82% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92%, 100% { transform: scale(0); }
}
@keyframes la-chart-spline-run {
  0%, 14% { offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  36%, 44% { offset-distance: 39%; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  82%, 100% { offset-distance: 100%; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-spline .la-chart-spline__fx-dot { animation: none !important; } }
`

export function ChartSplineIcon({ size = 24, animate, className, ...props }: ChartSplineIconProps) {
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
      className={`la-chart-spline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" />
      <circle className="la-chart-spline__fx-dot" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ChartSplineIcon
