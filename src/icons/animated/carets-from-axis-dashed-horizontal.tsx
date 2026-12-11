import type { SVGProps } from 'react'

export interface CaretsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired off the axis: both carets crouch onto the dashed axis, then are shot away from it, up and down, fading
// as they leave the frame (the svg lets them leave whole), and the dashes kick apart; fresh carets then grow
// out on each side of the axis, clear of the dashes, and ease out into place.
const css = `
.la-carets-from-axis-dashed-horizontal { overflow: visible; }
.la-carets-from-axis-dashed-horizontal__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-dashed-horizontal__bot { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-dashed-horizontal__top-squash { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-dashed-horizontal__bot-squash { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top { animation: la-carets-from-axis-dashed-horizontal-fire-top .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot { animation: la-carets-from-axis-dashed-horizontal-fire-bot .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top-squash, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top-squash,
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot-squash, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot-squash { animation: la-carets-from-axis-dashed-horizontal-crouch .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-n1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-n1 { animation: la-carets-from-axis-dashed-horizontal-kick-n1 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-p1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-p1 { animation: la-carets-from-axis-dashed-horizontal-kick-p1 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-p2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-p2 { animation: la-carets-from-axis-dashed-horizontal-kick-p2 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-n2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-n2 { animation: la-carets-from-axis-dashed-horizontal-kick-n2 .9s both; }
@keyframes la-carets-from-axis-dashed-horizontal-fire-top {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(-4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateY(-7.5px); opacity: 0; }
  33.1%, 38% { transform: translateY(2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-horizontal-fire-bot {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(-1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateY(7.5px); opacity: 0; }
  33.1%, 38% { transform: translateY(-2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-horizontal-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: scaleY(.9); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: scaleY(1.12); }
  31%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-n1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-0.35px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-p1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(0.35px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-p2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(0.7px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-n2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-0.7px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top-squash, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot-squash, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-n1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-p1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-p2, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-n2 { animation: none !important; } }
`

export function CaretsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisDashedHorizontalIconProps) {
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
      className={`la-carets-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-from-axis-dashed-horizontal__dash-n1" d="M10 12H8" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-p1" d="M16 12h-2" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-p2" d="M22 12h-2" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-n2" d="M4 12H2" />
      <g className="la-carets-from-axis-dashed-horizontal__bot">
        <g className="la-carets-from-axis-dashed-horizontal__bot-squash">
          <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
        </g>
      </g>
      <g className="la-carets-from-axis-dashed-horizontal__top">
        <g className="la-carets-from-axis-dashed-horizontal__top-squash">
          <path d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedHorizontalIcon
