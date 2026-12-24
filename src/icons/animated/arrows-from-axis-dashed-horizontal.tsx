import { type SVGProps } from 'react'

export interface ArrowsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the axis: both arrows are drawn back until they stand on the axis as its dashes close up; then each head shoots out
// pulling its shaft from the axis, and the shaft lets go behind it.
const css = `
.la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__fx-shaft { opacity: 0; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__arrow-a, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__arrow-a { animation: la-arrows-from-axis-dashed-horizontal-arrow-a 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__arrow-b, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__arrow-b { animation: la-arrows-from-axis-dashed-horizontal-arrow-b 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__fx-shaft, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__fx-shaft { animation: la-arrows-from-axis-dashed-horizontal-shaft 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-a, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-a { animation: la-arrows-from-axis-dashed-horizontal-dash-a 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-b, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-b { animation: la-arrows-from-axis-dashed-horizontal-dash-b 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-c, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-c { animation: la-arrows-from-axis-dashed-horizontal-dash-c 0.9s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-d, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-d { animation: la-arrows-from-axis-dashed-horizontal-dash-d 0.9s both; }
@keyframes la-arrows-from-axis-dashed-horizontal-arrow-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-arrow-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-shaft {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  88.2%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.05; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-dash-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-dash-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-dash-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-dash-d {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 35% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__arrow-a, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__arrow-b, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__fx-shaft, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-a, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-b, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-c, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-d { animation: none !important; } }
`

export function ArrowsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisDashedHorizontalIconProps) {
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
      className={`la-arrows-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-from-axis-dashed-horizontal__dash-a" d="M4 12H2" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-b" d="M10 12H8" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-c" d="M16 12h-2" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-d" d="M22 12h-2" />
      <path className="la-arrows-from-axis-dashed-horizontal__fx-shaft" pathLength={1} d="M12 12V8" />
      <path className="la-arrows-from-axis-dashed-horizontal__fx-shaft" pathLength={1} d="M12 12v4" />
      <g className="la-arrows-from-axis-dashed-horizontal__arrow-a">
        <path d="M12 2v6" />
        <path d="m9 5 3-3 3 3" />
      </g>
      <g className="la-arrows-from-axis-dashed-horizontal__arrow-b">
        <path d="M12 16v6" />
        <path d="m9 19 3 3 3-3" />
      </g>
    </svg>
  )
}

export default ArrowsFromAxisDashedHorizontalIcon
