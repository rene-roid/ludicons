import type { SVGProps } from 'react'

export interface SquareDashedXCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clear the selection: the X pulls out and the dashes stretch until they join into one whole box; then the X strikes across its corner,
// stroke by stroke, and the outline breaks back into dashes.
// Stand-ins: one line with the same dash pattern, whose gaps close, and the missing corner, drawn from both its ends.
// The line's corners are short straight steps, because Chrome mismeasures small arcs under a dash.
const css = `
.la-square-dashed-x-corner .la-square-dashed-x-corner__fx-dash, .la-square-dashed-x-corner .la-square-dashed-x-corner__fx-corner { opacity: 0; }
.la-square-dashed-x-corner:hover .la-square-dashed-x-corner__dashes, .la-square-dashed-x-corner.la-on .la-square-dashed-x-corner__dashes { animation: la-square-dashed-x-corner-dashes 1s both; }
.la-square-dashed-x-corner:hover .la-square-dashed-x-corner__fx-dash, .la-square-dashed-x-corner.la-on .la-square-dashed-x-corner__fx-dash { animation: la-square-dashed-x-corner-dash 1s both; }
.la-square-dashed-x-corner:hover .la-square-dashed-x-corner__fx-corner, .la-square-dashed-x-corner.la-on .la-square-dashed-x-corner__fx-corner { animation: la-square-dashed-x-corner-corner 1s both; }
.la-square-dashed-x-corner:hover .la-square-dashed-x-corner__a, .la-square-dashed-x-corner.la-on .la-square-dashed-x-corner__a { animation: la-square-dashed-x-corner-a 1s both; }
.la-square-dashed-x-corner:hover .la-square-dashed-x-corner__b, .la-square-dashed-x-corner.la-on .la-square-dashed-x-corner__b { animation: la-square-dashed-x-corner-b 1s both; }
@keyframes la-square-dashed-x-corner-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-x-corner-dash {
  0% { opacity: 1; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 58% { opacity: 1; stroke-dasharray: 5 0 7.135 0 5 0 5 0 7.135 0 5 0 5 0 7.135 0 5 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; }
}
@keyframes la-square-dashed-x-corner-corner {
  0% { opacity: 0; stroke-dasharray: 0 21.2 0 30; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 0 21.2 0 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 56% { opacity: 1; stroke-dasharray: 10.6 0 10.6 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { opacity: 1; stroke-dasharray: 0 21.2 0 30; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 0 21.2 0 30; }
}
@keyframes la-square-dashed-x-corner-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-dashed-x-corner-b {
  0%, 6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-x-corner .la-square-dashed-x-corner__dashes, .la-square-dashed-x-corner .la-square-dashed-x-corner__fx-dash, .la-square-dashed-x-corner .la-square-dashed-x-corner__fx-corner, .la-square-dashed-x-corner .la-square-dashed-x-corner__a, .la-square-dashed-x-corner .la-square-dashed-x-corner__b { animation: none !important; } }
`

export function SquareDashedXCornerIcon({ size = 24, animate, className, ...props }: SquareDashedXCornerIconProps) {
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
      className={`la-square-dashed-x-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-dashed-x-corner__dashes">
        <path d="M14 3h1" />
        <path d="M19 3a2 2 0 0 1 2 2" />
        <path d="M21 9v1" />
        <path d="M3 14v1" />
        <path d="M3 9v1" />
        <path d="M5 21a2 2 0 0 1-2-2" />
        <path d="M5 3a2 2 0 0 0-2 2" />
        <path d="M9 21h1" />
        <path d="M9 3h1" />
      </g>
      <path className="la-square-dashed-x-corner__fx-dash" d="M21 10V5L20.950 4.555L20.802 4.132L20.564 3.753L20.247 3.436L19.868 3.198L19.445 3.050L19 3H5L4.555 3.050L4.132 3.198L3.753 3.436L3.436 3.753L3.198 4.132L3.050 4.555L3 5V19L3.050 19.445L3.198 19.868L3.436 20.247L3.753 20.564L4.132 20.802L4.555 20.950L5 21H10" />
      <path className="la-square-dashed-x-corner__fx-corner" d="M10 21h9a2 2 0 0 0 2-2v-9" />
      <path className="la-square-dashed-x-corner__a" pathLength={1} d="m16 16 5 5" />
      <path className="la-square-dashed-x-corner__b" pathLength={1} d="m21 16-5 5" />
    </svg>
  )
}

export default SquareDashedXCornerIcon
