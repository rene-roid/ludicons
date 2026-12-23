import type { SVGProps } from 'react'

export interface CaretsToAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The carets squeeze the axis: they back off while the axis gathers into a short bar between them, hang a beat, then
// close on it together, and the pinched bar squirts out to both sides, back to its full length.
const css = `
.la-carets-to-axis-horizontal:hover .la-carets-to-axis-horizontal__top, .la-carets-to-axis-horizontal.la-on .la-carets-to-axis-horizontal__top { animation: la-carets-to-axis-horizontal-press-top .95s both; }
.la-carets-to-axis-horizontal:hover .la-carets-to-axis-horizontal__bot, .la-carets-to-axis-horizontal.la-on .la-carets-to-axis-horizontal__bot { animation: la-carets-to-axis-horizontal-press-bot .95s both; }
.la-carets-to-axis-horizontal:hover .la-carets-to-axis-horizontal__axis, .la-carets-to-axis-horizontal.la-on .la-carets-to-axis-horizontal__axis { animation: la-carets-to-axis-horizontal-squeeze .95s both; }
@keyframes la-carets-to-axis-horizontal-press-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateY(-0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-horizontal-press-bot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateY(0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-horizontal-squeeze {
  0% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { stroke-dasharray: .2 2.2; stroke-dashoffset: -.4; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: .05; }
  100% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-to-axis-horizontal .la-carets-to-axis-horizontal__top, .la-carets-to-axis-horizontal .la-carets-to-axis-horizontal__bot, .la-carets-to-axis-horizontal .la-carets-to-axis-horizontal__axis { animation: none !important; } }
`

export function CaretsToAxisHorizontalIcon({ size = 24, animate, className, ...props }: CaretsToAxisHorizontalIconProps) {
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
      className={`la-carets-to-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-to-axis-horizontal__axis" pathLength={1} d="M22 12H2" />
      <path className="la-carets-to-axis-horizontal__top" d="M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      <path className="la-carets-to-axis-horizontal__bot" d="M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
    </svg>
  )
}

export default CaretsToAxisHorizontalIcon
