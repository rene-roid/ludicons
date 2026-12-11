import type { SVGProps } from 'react'

export interface CaretsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired off the axis: both carets crouch onto the axis, then are shot away from it, up and down, fading as
// they leave the frame (the svg lets them leave whole); the solid axis is the launch rail and holds still
// (the two pushes cancel). Fresh carets then grow out on each side of the axis and ease out into place.
const css = `
.la-carets-from-axis-horizontal { overflow: visible; }
.la-carets-from-axis-horizontal__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-horizontal__bot { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-horizontal__top-squash { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-horizontal__bot-squash { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__top, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__top { animation: la-carets-from-axis-horizontal-fire-top .9s both; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__bot, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__bot { animation: la-carets-from-axis-horizontal-fire-bot .9s both; }
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__top-squash, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__top-squash,
.la-carets-from-axis-horizontal:hover .la-carets-from-axis-horizontal__bot-squash, .la-carets-from-axis-horizontal.la-on .la-carets-from-axis-horizontal__bot-squash { animation: la-carets-from-axis-horizontal-crouch .9s both; }
@keyframes la-carets-from-axis-horizontal-fire-top {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(-4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateY(-7.5px); opacity: 0; }
  33.1%, 38% { transform: translateY(2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-horizontal-fire-bot {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(-1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateY(7.5px); opacity: 0; }
  33.1%, 38% { transform: translateY(-2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-horizontal-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: scaleY(.9); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: scaleY(1.12); }
  31%, 100% { transform: none; }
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
