import type { SVGProps } from 'react'

export interface CaretsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The carets compress toward the axis and spring outward together.
const css = `
.la-carets-from-axis-horizontal__top-squash { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-horizontal__bot-squash { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__top, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__top { animation: la-carets-from-axis-horizontal-fire-top .7s both; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__bot, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__bot { animation: la-carets-from-axis-horizontal-fire-bot .7s both; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__top-squash, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__top-squash,
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__bot-squash, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__bot-squash { animation: la-carets-from-axis-horizontal-crouch .7s both; }
@keyframes la-carets-from-axis-horizontal-fire-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(1.35px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44% { transform: translateY(-0.8px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-horizontal-fire-bot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(-1.35px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44% { transform: translateY(0.8px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-horizontal-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(.76); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__top, .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__bot, .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__top-squash, .la-carets-from-axis-horizontal .la-carets-from-axis-horizontal__bot-squash { animation: none !important; } }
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
        <g className="la-carets-from-axis-horizontal__bot-squash">
          <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
        </g>
      </g>
      <g className="la-carets-from-axis-horizontal__top">
        <g className="la-carets-from-axis-horizontal__top-squash">
          <path d="M16.703 6.288A1 1 0 0 1 16 8H8a1 1 0 0 1-.703-1.712l3.991-3.99a1 1 0 0 1 1.425-.001z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisHorizontalIcon
