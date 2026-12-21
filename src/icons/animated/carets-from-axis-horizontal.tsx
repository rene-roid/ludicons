import type { SVGProps } from 'react'

export interface CaretsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired from the axis: both carets draw in until they nearly touch it, hang a beat, then shoot out away from it
// past their places and ease home. They move rigidly, so the strokes never distort.
const css = `
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__top, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__top { animation: la-carets-from-axis-horizontal-fire-top .8s both; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__bot, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__bot { animation: la-carets-from-axis-horizontal-fire-bot .8s both; }
@keyframes la-carets-from-axis-horizontal-fire-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateY(-0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-horizontal-fire-bot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateY(0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__top, .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__bot { animation: none !important; } }
`

export function CaretsFromAxisHorizontalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisHorizontalIconProps) {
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
      className={`la-carets-from-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 12H2" />
      <g className="la-carets-from-axis-horizontal__bot">
        <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      </g>
      <g className="la-carets-from-axis-horizontal__top">
        <path d="M16.703 6.288A1 1 0 0 1 16 8H8a1 1 0 0 1-.703-1.712l3.991-3.99a1 1 0 0 1 1.425-.001z" />
      </g>
    </svg>
  )
}

export default CaretsFromAxisHorizontalIcon
