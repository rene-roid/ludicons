import type { SVGProps } from 'react'

export interface CaretsToAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The carets squeeze the axis: they back off while the axis gathers into a short bar between them, hang a beat, then
// close on it together, and the pinched bar squirts out to both sides, back to its full length.
const css = `
.la-carets-to-axis-vertical:hover .la-carets-to-axis-vertical__left, .la-carets-to-axis-vertical.la-on .la-carets-to-axis-vertical__left { animation: la-carets-to-axis-vertical-press-left .95s both; }
.la-carets-to-axis-vertical:hover .la-carets-to-axis-vertical__right, .la-carets-to-axis-vertical.la-on .la-carets-to-axis-vertical__right { animation: la-carets-to-axis-vertical-press-right .95s both; }
.la-carets-to-axis-vertical:hover .la-carets-to-axis-vertical__axis, .la-carets-to-axis-vertical.la-on .la-carets-to-axis-vertical__axis { animation: la-carets-to-axis-vertical-squeeze .95s both; }
@keyframes la-carets-to-axis-vertical-press-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateX(-0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-vertical-press-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 37% { transform: translateX(0.95px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  48%, 62% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-carets-to-axis-vertical-squeeze {
  0% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 45% { stroke-dasharray: .2 2.2; stroke-dashoffset: -.4; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: .05; }
  100% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-to-axis-vertical .la-carets-to-axis-vertical__left, .la-carets-to-axis-vertical .la-carets-to-axis-vertical__right, .la-carets-to-axis-vertical .la-carets-to-axis-vertical__axis { animation: none !important; } }
`

export function CaretsToAxisVerticalIcon({ size = 24, animate, className, ...props }: CaretsToAxisVerticalIconProps) {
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
      className={`la-carets-to-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-carets-to-axis-vertical__axis" pathLength={1} d="M12 2v20" />
      <path className="la-carets-to-axis-vertical__left" d="M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      <path className="la-carets-to-axis-vertical__right" d="M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
    </svg>
  )
}

export default CaretsToAxisVerticalIcon
