import type { SVGProps } from 'react'

export interface CaretsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pushed off the axis: both carets are pressed in onto the dashed axis, squashing as they go, while the dashes
// bunch toward the middle; then the axis springs back out and fires the carets away from it, up and down, and
// they brake hard on their marks, their tips flattening for a moment.
const css = `
.la-carets-from-axis-dashed-horizontal__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-dashed-horizontal__bot { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-dashed-horizontal__top-tip { transform-box: view-box; transform-origin: 12px 2.3px; }
.la-carets-from-axis-dashed-horizontal__bot-tip { transform-box: view-box; transform-origin: 12px 21.7px; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top { animation: la-carets-from-axis-dashed-horizontal-press-top .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot { animation: la-carets-from-axis-dashed-horizontal-press-bot .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top-tip, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top-tip,
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot-tip, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot-tip { animation: la-carets-from-axis-dashed-horizontal-brake .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-l2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-l2 { animation: la-carets-from-axis-dashed-horizontal-outer-l .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-l1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-l1 { animation: la-carets-from-axis-dashed-horizontal-inner-l .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-r1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-r1 { animation: la-carets-from-axis-dashed-horizontal-inner-r .8s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-r2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-r2 { animation: la-carets-from-axis-dashed-horizontal-outer-r .8s both; }
@keyframes la-carets-from-axis-dashed-horizontal-press-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateY(1px) scaleY(.68); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { transform: translateY(.3px) scaleY(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: none; }
}

@keyframes la-carets-from-axis-dashed-horizontal-press-bot {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateY(-1px) scaleY(.68); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { transform: translateY(-.3px) scaleY(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: none; }
}

@keyframes la-carets-from-axis-dashed-horizontal-brake {
  0%, 43% { transform: none; animation-timing-function: ease-out; }
  47% { transform: scaleY(.84); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}

@keyframes la-carets-from-axis-dashed-horizontal-outer-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-inner-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateX(.45px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateX(-.3px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-inner-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateX(-.45px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateX(.3px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-outer-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 36% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top-tip, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot-tip, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-l2, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-l1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-r1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-r2 { animation: none !important; } }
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
      <path className="la-carets-from-axis-dashed-horizontal__dash-l1" d="M10 12H8" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-r1" d="M16 12h-2" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-r2" d="M22 12h-2" />
      <path className="la-carets-from-axis-dashed-horizontal__dash-l2" d="M4 12H2" />
      <g className="la-carets-from-axis-dashed-horizontal__bot">
        <g className="la-carets-from-axis-dashed-horizontal__bot-tip">
          <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
        </g>
      </g>
      <g className="la-carets-from-axis-dashed-horizontal__top">
        <g className="la-carets-from-axis-dashed-horizontal__top-tip">
          <path d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedHorizontalIcon
