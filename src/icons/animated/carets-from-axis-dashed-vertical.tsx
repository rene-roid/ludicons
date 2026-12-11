import type { SVGProps } from 'react'

export interface CaretsFromAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired off the axis: both carets crouch onto the dashed axis, then are shot away from it, left and right, fading
// as they leave the frame (the svg lets them leave whole), and the dashes kick apart; fresh carets then grow
// out on each side of the axis, clear of the dashes, and ease out into place.
const css = `
.la-carets-from-axis-dashed-vertical { overflow: visible; }
.la-carets-from-axis-dashed-vertical__left { transform-box: view-box; transform-origin: 8px 12px; }
.la-carets-from-axis-dashed-vertical__right { transform-box: view-box; transform-origin: 16px 12px; }
.la-carets-from-axis-dashed-vertical__left-squash { transform-box: view-box; transform-origin: 8px 12px; }
.la-carets-from-axis-dashed-vertical__right-squash { transform-box: view-box; transform-origin: 16px 12px; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__left, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__left { animation: la-carets-from-axis-dashed-vertical-fire-left .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__right, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__right { animation: la-carets-from-axis-dashed-vertical-fire-right .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__left-squash, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__left-squash,
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__right-squash, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__right-squash { animation: la-carets-from-axis-dashed-vertical-crouch .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-n2, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-n2 { animation: la-carets-from-axis-dashed-vertical-kick-n2 .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-n1, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-n1 { animation: la-carets-from-axis-dashed-vertical-kick-n1 .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-p1, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-p1 { animation: la-carets-from-axis-dashed-vertical-kick-p1 .9s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-p2, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-p2 { animation: la-carets-from-axis-dashed-vertical-kick-p2 .9s both; }
@keyframes la-carets-from-axis-dashed-vertical-fire-left {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateX(-4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateX(-7.5px); opacity: 0; }
  33.1%, 38% { transform: translateX(2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-vertical-fire-right {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateX(4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateX(7.5px); opacity: 0; }
  33.1%, 38% { transform: translateX(-2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-vertical-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: scaleX(.9); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: scaleX(1.12); }
  31%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-n2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(-0.7px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-n1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(-0.35px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-p1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(-0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(0.35px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-p2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(0.7px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__left, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__right, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__left-squash, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__right-squash, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-n2, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-n1, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-p1, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-p2 { animation: none !important; } }
`

export function CaretsFromAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisDashedVerticalIconProps) {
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
      className={`la-carets-from-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-from-axis-dashed-vertical__dash-n2" d="M12 2v2" />
      <path className="la-carets-from-axis-dashed-vertical__dash-n1" d="M12 8v2" />
      <path className="la-carets-from-axis-dashed-vertical__dash-p1" d="M12 14v2" />
      <path className="la-carets-from-axis-dashed-vertical__dash-p2" d="M12 20v2" />
      <g className="la-carets-from-axis-dashed-vertical__right">
        <g className="la-carets-from-axis-dashed-vertical__right-squash">
          <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
        </g>
      </g>
      <g className="la-carets-from-axis-dashed-vertical__left">
        <g className="la-carets-from-axis-dashed-vertical__left-squash">
          <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedVerticalIcon
