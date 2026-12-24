import { type SVGProps } from 'react'

export interface SquareDashedXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clear the selection: the X pulls out and the dashes stretch until they join into one whole box; then the X is
// struck again, stroke by stroke, and the outline breaks back into dashes. The outline is one stand-in line with the
// same dash pattern, whose gaps close.
const css = `
.la-square-dashed-x .la-square-dashed-x__fx-dash { opacity: 0; }
.la-square-dashed-x:hover .la-square-dashed-x__dashes, .la-square-dashed-x.la-on .la-square-dashed-x__dashes { animation: la-square-dashed-x-dashes 1s both; }
.la-square-dashed-x:hover .la-square-dashed-x__fx-dash, .la-square-dashed-x.la-on .la-square-dashed-x__fx-dash { animation: la-square-dashed-x-dash 1s both; }
.la-square-dashed-x:hover .la-square-dashed-x__a, .la-square-dashed-x.la-on .la-square-dashed-x__a { animation: la-square-dashed-x-a 1s both; }
.la-square-dashed-x:hover .la-square-dashed-x__b, .la-square-dashed-x.la-on .la-square-dashed-x__b { animation: la-square-dashed-x-b 1s both; }
@keyframes la-square-dashed-x-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-x-dash {
  0% { opacity: 1; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 58% { opacity: 1; stroke-dasharray: 5 0 7.135 0 5 0 5 0 7.135 0 5 0 5 0 7.135 0 5 0 5 0 7.135 0 5 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; stroke-dasharray: 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4 1 4 3.135 4 1 4; }
}
@keyframes la-square-dashed-x-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  58%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-dashed-x-b {
  0%, 6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  19.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-x .la-square-dashed-x__dashes, .la-square-dashed-x .la-square-dashed-x__fx-dash, .la-square-dashed-x .la-square-dashed-x__a, .la-square-dashed-x .la-square-dashed-x__b { animation: none !important; } }
`

export function SquareDashedXIcon({ size = 24, animate, className, ...props }: SquareDashedXIconProps) {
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
      className={`la-square-dashed-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-dashed-x__dashes">
        <path d="M14 21h1" />
        <path d="M14 3h1" />
        <path d="M19 3a2 2 0 0 1 2 2" />
        <path d="M21 14v1" />
        <path d="M21 19a2 2 0 0 1-2 2" />
        <path d="M21 9v1" />
        <path d="M3 14v1" />
        <path d="M3 9v1" />
        <path d="M5 21a2 2 0 0 1-2-2" />
        <path d="M5 3a2 2 0 0 0-2 2" />
        <path d="M9 21h1" />
        <path d="M9 3h1" />
      </g>
      <path className="la-square-dashed-x__fx-dash" d="M21 10V5L20.950 4.555L20.802 4.132L20.564 3.753L20.247 3.436L19.868 3.198L19.445 3.050L19 3H5L4.555 3.050L4.132 3.198L3.753 3.436L3.436 3.753L3.198 4.132L3.050 4.555L3 5V19L3.050 19.445L3.198 19.868L3.436 20.247L3.753 20.564L4.132 20.802L4.555 20.950L5 21H19L19.445 20.950L19.868 20.802L20.247 20.564L20.564 20.247L20.802 19.868L20.950 19.445L21 19V10" />
      <path className="la-square-dashed-x__a" pathLength={1} d="m9 9 6 6" />
      <path className="la-square-dashed-x__b" pathLength={1} d="m9 15 6-6" />
    </svg>
  )
}

export default SquareDashedXIcon
