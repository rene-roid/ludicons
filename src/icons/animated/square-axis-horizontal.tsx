import type { SVGProps } from 'react'

export interface SquareAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut in two: the axis draws back to its left end while the two halves reach out to each other and close into one whole square;
// then the axis slices across through it like a blade and the halves spring apart, jump clear of it and ease back.
// The missing stretches of the square are stand-in arms, each hidden inside its half's round cap when short.
const css = `
.la-square-axis-horizontal .la-square-axis-horizontal__fx-arm { opacity: 0; }
.la-square-axis-horizontal:hover .la-square-axis-horizontal__a, .la-square-axis-horizontal.la-on .la-square-axis-horizontal__a { animation: la-square-axis-horizontal-part-a 1.1s both; }
.la-square-axis-horizontal:hover .la-square-axis-horizontal__b, .la-square-axis-horizontal.la-on .la-square-axis-horizontal__b { animation: la-square-axis-horizontal-part-b 1.1s both; }
.la-square-axis-horizontal:hover .la-square-axis-horizontal__fx-arm, .la-square-axis-horizontal.la-on .la-square-axis-horizontal__fx-arm { animation: la-square-axis-horizontal-close 1.1s both; }
.la-square-axis-horizontal:hover .la-square-axis-horizontal__axis, .la-square-axis-horizontal.la-on .la-square-axis-horizontal__axis { animation: la-square-axis-horizontal-cut 1.1s both; }
@keyframes la-square-axis-horizontal-part-a {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-horizontal-part-b {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-horizontal-close {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 48% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@keyframes la-square-axis-horizontal-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-axis-horizontal .la-square-axis-horizontal__a, .la-square-axis-horizontal .la-square-axis-horizontal__b, .la-square-axis-horizontal .la-square-axis-horizontal__fx-arm, .la-square-axis-horizontal .la-square-axis-horizontal__axis { animation: none !important; } }
`

export function SquareAxisHorizontalIcon({ size = 24, animate, className, ...props }: SquareAxisHorizontalIconProps) {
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
      className={`la-square-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-axis-horizontal__axis" pathLength={1} d="M22 12H2" />
      <g className="la-square-axis-horizontal__a">
        <path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
        <path className="la-square-axis-horizontal__fx-arm" pathLength={1} d="M3 8V12" />
        <path className="la-square-axis-horizontal__fx-arm" pathLength={1} d="M21 8V12" />
      </g>
      <g className="la-square-axis-horizontal__b">
        <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
        <path className="la-square-axis-horizontal__fx-arm" pathLength={1} d="M3 16V12" />
        <path className="la-square-axis-horizontal__fx-arm" pathLength={1} d="M21 16V12" />
      </g>
    </svg>
  )
}

export default SquareAxisHorizontalIcon
