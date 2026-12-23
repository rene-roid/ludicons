import type { SVGProps } from 'react'

export interface CaretsToAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The carets squeeze the axis: they back off while the dashes bunch up into a short bar between them, hang a beat, then
// close on it together, and the pinched bar squirts out to both sides, the dashes flying back to their places.
const css = `
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__left, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__left { animation: la-carets-to-axis-dashed-vertical-press-left .95s both; }
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__right, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__right { animation: la-carets-to-axis-dashed-vertical-press-right .95s both; }
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__dash-a, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__dash-a { animation: la-carets-to-axis-dashed-vertical-squeeze-a .95s both; }
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__dash-b, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__dash-b { animation: la-carets-to-axis-dashed-vertical-squeeze-b .95s both; }
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__dash-c, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__dash-c { animation: la-carets-to-axis-dashed-vertical-squeeze-c .95s both; }
.la-carets-to-axis-dashed-vertical:hover .la-carets-to-axis-dashed-vertical__dash-d, .la-carets-to-axis-dashed-vertical.la-on .la-carets-to-axis-dashed-vertical__dash-d { animation: la-carets-to-axis-dashed-vertical-squeeze-d .95s both; }
@keyframes la-carets-to-axis-dashed-vertical-press-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateX(-0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-vertical-press-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateX(0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-vertical-squeeze-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-vertical-squeeze-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-vertical-squeeze-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-dashed-vertical-squeeze-d {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__left, .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__right, .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__dash-a, .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__dash-b, .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__dash-c, .la-carets-to-axis-dashed-vertical .la-carets-to-axis-dashed-vertical__dash-d { animation: none !important; } }
`

export function CaretsToAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: CaretsToAxisDashedVerticalIconProps) {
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
      className={`la-carets-to-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-to-axis-dashed-vertical__dash-a" d="M12 2v2" />
      <path className="la-carets-to-axis-dashed-vertical__dash-b" d="M12 8v2" />
      <path className="la-carets-to-axis-dashed-vertical__dash-c" d="M12 14v2" />
      <path className="la-carets-to-axis-dashed-vertical__dash-d" d="M12 20v2" />
      <path className="la-carets-to-axis-dashed-vertical__left" d="M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      <path className="la-carets-to-axis-dashed-vertical__right" d="M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
    </svg>
  )
}

export default CaretsToAxisDashedVerticalIcon
