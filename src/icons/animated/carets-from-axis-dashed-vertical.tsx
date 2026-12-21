import type { SVGProps } from 'react'

export interface CaretsFromAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired from the axis: both carets draw in until they nearly touch it, hang a beat, then shoot out away from it
// past their places and ease home. They move rigidly, so the strokes never distort.
const css = `
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__left, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__left { animation: la-carets-from-axis-dashed-vertical-fire-left .8s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__right, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__right { animation: la-carets-from-axis-dashed-vertical-fire-right .8s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-n2, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-n2 { animation: la-carets-from-axis-dashed-vertical-kick-n2 .8s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-n1, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-n1 { animation: la-carets-from-axis-dashed-vertical-kick-n1 .8s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-p1, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-p1 { animation: la-carets-from-axis-dashed-vertical-kick-p1 .8s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__dash-p2, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__dash-p2 { animation: la-carets-from-axis-dashed-vertical-kick-p2 .8s both; }
@keyframes la-carets-from-axis-dashed-vertical-fire-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateX(-0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-fire-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateX(0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-n2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateY(-0.7px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-n1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateY(-0.35px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-p1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(-0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateY(0.35px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-kick-p2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateY(0.7px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__left, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__right, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-n2, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-n1, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-p1, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__dash-p2 { animation: none !important; } }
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
        <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      </g>
      <g className="la-carets-from-axis-dashed-vertical__left">
        <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedVerticalIcon
