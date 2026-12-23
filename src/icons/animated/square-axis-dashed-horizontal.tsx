import type { SVGProps } from 'react'

export interface SquareAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Perforated: the dashed axis is wound back to the left dash by dash while the two halves reach out to each other and close into one
// whole square; then the dashes are punched across through it one after another, and on the last one the halves break
// apart, jump clear of the axis and ease back.
// The missing stretches of the square are stand-in arms, each hidden inside its half's round cap when short.
const css = `
.la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__fx-arm { opacity: 0; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__a, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__a { animation: la-square-axis-dashed-horizontal-part-a 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__b, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__b { animation: la-square-axis-dashed-horizontal-part-b 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__fx-arm, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__fx-arm { animation: la-square-axis-dashed-horizontal-close 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__d1, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__d1 { animation: la-square-axis-dashed-horizontal-punch-1 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__d2, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__d2 { animation: la-square-axis-dashed-horizontal-punch-2 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__d3, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__d3 { animation: la-square-axis-dashed-horizontal-punch-3 1.1s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__d4, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__d4 { animation: la-square-axis-dashed-horizontal-punch-4 1.1s both; }
@keyframes la-square-axis-dashed-horizontal-part-a {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-horizontal-part-b {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-horizontal-close {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 48% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@keyframes la-square-axis-dashed-horizontal-punch-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18% { opacity: 0; animation-timing-function: steps(1, end); }
  38%, 100% { opacity: 1; }
}
@keyframes la-square-axis-dashed-horizontal-punch-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  41.5%, 100% { opacity: 1; }
}
@keyframes la-square-axis-dashed-horizontal-punch-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 1; }
}
@keyframes la-square-axis-dashed-horizontal-punch-4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  48.5%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__a, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__b, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__fx-arm, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__d1, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__d2, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__d3, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__d4 { animation: none !important; } }
`

export function SquareAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: SquareAxisDashedHorizontalIconProps) {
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
      className={`la-square-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-axis-dashed-horizontal__d1" d="M4 12H2" />
      <path className="la-square-axis-dashed-horizontal__d2" d="M10 12H8" />
      <path className="la-square-axis-dashed-horizontal__d3" d="M16 12h-2" />
      <path className="la-square-axis-dashed-horizontal__d4" d="M22 12h-2" />
      <g className="la-square-axis-dashed-horizontal__a">
        <path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
        <path className="la-square-axis-dashed-horizontal__fx-arm" pathLength={1} d="M3 8V12" />
        <path className="la-square-axis-dashed-horizontal__fx-arm" pathLength={1} d="M21 8V12" />
      </g>
      <g className="la-square-axis-dashed-horizontal__b">
        <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
        <path className="la-square-axis-dashed-horizontal__fx-arm" pathLength={1} d="M3 16V12" />
        <path className="la-square-axis-dashed-horizontal__fx-arm" pathLength={1} d="M21 16V12" />
      </g>
    </svg>
  )
}

export default SquareAxisDashedHorizontalIcon
