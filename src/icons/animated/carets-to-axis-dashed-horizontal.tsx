import type { SVGProps } from 'react'

export interface CaretsToAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The carets squeeze the axis: they back off while the dashes bunch up into a short bar between them, hang a beat, then
// close on it together, and the pinched bar squirts out to both sides, the dashes flying back to their places.
const css = `
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__top, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__top { animation: la-carets-to-axis-dashed-horizontal-press-top .95s both; }
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__bot, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__bot { animation: la-carets-to-axis-dashed-horizontal-press-bot .95s both; }
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__dash-a, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__dash-a { animation: la-carets-to-axis-dashed-horizontal-squeeze-a .95s both; }
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__dash-b, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__dash-b { animation: la-carets-to-axis-dashed-horizontal-squeeze-b .95s both; }
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__dash-c, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__dash-c { animation: la-carets-to-axis-dashed-horizontal-squeeze-c .95s both; }
.la-carets-to-axis-dashed-horizontal:hover .la-carets-to-axis-dashed-horizontal__dash-d, .la-carets-to-axis-dashed-horizontal.la-on .la-carets-to-axis-dashed-horizontal__dash-d { animation: la-carets-to-axis-dashed-horizontal-squeeze-d .95s both; }
@keyframes la-carets-to-axis-dashed-horizontal-press-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateY(-0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-horizontal-press-bot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateY(0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-horizontal-squeeze-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateX(8px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-horizontal-squeeze-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-horizontal-squeeze-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-horizontal-squeeze-d {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateX(-8px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__top, .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__bot, .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__dash-a, .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__dash-b, .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__dash-c, .la-carets-to-axis-dashed-horizontal .la-carets-to-axis-dashed-horizontal__dash-d { animation: none !important; } }
`

export function CaretsToAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: CaretsToAxisDashedHorizontalIconProps) {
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
      className={`la-carets-to-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-to-axis-dashed-horizontal__dash-a" d="M4 12H2" />
      <path className="la-carets-to-axis-dashed-horizontal__dash-b" d="M10 12H8" />
      <path className="la-carets-to-axis-dashed-horizontal__dash-c" d="M16 12h-2" />
      <path className="la-carets-to-axis-dashed-horizontal__dash-d" d="M22 12h-2" />
      <path className="la-carets-to-axis-dashed-horizontal__top" d="M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      <path className="la-carets-to-axis-dashed-horizontal__bot" d="M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
    </svg>
  )
}

export default CaretsToAxisDashedHorizontalIcon
