import { useId, type SVGProps } from 'react'

export interface CaretsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired off the axis: both carets crouch onto the dashed axis, then are shot away from it, up and down, clean
// out of the frame (the svg lets them leave whole), and the dashes kick apart; fresh carets then slide out from
// behind the axis, one up and one down, and ease into place.
const css = `
.la-carets-from-axis-dashed-horizontal { overflow: visible; }
.la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal__bot { transform-box: view-box; }
.la-carets-from-axis-dashed-horizontal__top-squash { transform-box: view-box; transform-origin: 12px 8px; }
.la-carets-from-axis-dashed-horizontal__bot-squash { transform-box: view-box; transform-origin: 12px 16px; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top { animation: la-carets-from-axis-dashed-horizontal-fire-top .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot { animation: la-carets-from-axis-dashed-horizontal-fire-bot .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__top-squash, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__top-squash,
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__bot-squash, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__bot-squash { animation: la-carets-from-axis-dashed-horizontal-crouch .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-l2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-l2 { animation: la-carets-from-axis-dashed-horizontal-kick-l2 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-l1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-l1 { animation: la-carets-from-axis-dashed-horizontal-kick-l1 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-r1, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-r1 { animation: la-carets-from-axis-dashed-horizontal-kick-r1 .9s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__dash-r2, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__dash-r2 { animation: la-carets-from-axis-dashed-horizontal-kick-r2 .9s both; }
@keyframes la-carets-from-axis-dashed-horizontal-fire-top {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(-5px); opacity: 1; }
  29%, 31% { transform: translateY(-10px); opacity: 0; }
  31.1% { transform: translateY(9.2px); opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  64%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-horizontal-fire-bot {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateY(-1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateY(5px); opacity: 1; }
  29%, 31% { transform: translateY(10px); opacity: 0; }
  31.1% { transform: translateY(-9.2px); opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  64%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-dashed-horizontal-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: scaleY(.9); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: scaleY(1.12); }
  31%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-l2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-.7px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-l1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-.35px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-r1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(.35px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-kick-r2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(.7px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__top-squash, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__bot-squash, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-l2, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-l1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-r1, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__dash-r2 { animation: none !important; } }
`

export function CaretsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisDashedHorizontalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topClip = `la-carets-from-axis-dashed-horizontal-top-${uid}`
  const botClip = `la-carets-from-axis-dashed-horizontal-bot-${uid}`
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
      <defs>
        {/* each caret can only be seen on its own side of the axis, so the fresh ones slide out from behind it */}
        <clipPath id={topClip}>
          <rect x="-4" y="-16" width="32" height="27" />
        </clipPath>
        <clipPath id={botClip}>
          <rect x="-4" y="13" width="32" height="27" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${botClip})`}>
        <g className="la-carets-from-axis-dashed-horizontal__bot">
          <g className="la-carets-from-axis-dashed-horizontal__bot-squash">
            <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
          </g>
        </g>
      </g>
      <g clipPath={`url(#${topClip})`}>
        <g className="la-carets-from-axis-dashed-horizontal__top">
          <g className="la-carets-from-axis-dashed-horizontal__top-squash">
            <path d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedHorizontalIcon
