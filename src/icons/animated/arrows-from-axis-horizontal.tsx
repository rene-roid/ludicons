import { type SVGProps } from 'react'

export interface ArrowsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the axis: both arrows are drawn back until they stand on the axis as it draws in; then each head shoots out
// pulling its shaft from the axis, and the shaft lets go behind it.
const css = `
.la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__fx-shaft { opacity: 0; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-a { animation: la-arrows-from-axis-horizontal-arrow-a 0.9s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-b, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-b { animation: la-arrows-from-axis-horizontal-arrow-b 0.9s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__fx-shaft, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__fx-shaft { animation: la-arrows-from-axis-horizontal-shaft 0.9s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__axis, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__axis { animation: la-arrows-from-axis-horizontal-axis 0.9s both; }
@keyframes la-arrows-from-axis-horizontal-arrow-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-arrow-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-shaft {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  88.2%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.05; }
}
@keyframes la-arrows-from-axis-horizontal-axis {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { stroke-dasharray: .6 3; stroke-dashoffset: -.2; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-b, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__fx-shaft, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__axis { animation: none !important; } }
`

export function ArrowsFromAxisHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisHorizontalIconProps) {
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
      className={`la-arrows-from-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-from-axis-horizontal__axis" pathLength={1} d="M22 12H2" />
      <path className="la-arrows-from-axis-horizontal__fx-shaft" pathLength={1} d="M12 12V8" />
      <path className="la-arrows-from-axis-horizontal__fx-shaft" pathLength={1} d="M12 12v4" />
      <g className="la-arrows-from-axis-horizontal__arrow-a">
        <path d="M12 2v6" />
        <path d="m15 5-3-3-3 3" />
      </g>
      <g className="la-arrows-from-axis-horizontal__arrow-b">
        <path d="M12 16v6" />
        <path d="m15 19-3 3-3-3" />
      </g>
    </svg>
  )
}

export default ArrowsFromAxisHorizontalIcon
