import type { SVGProps } from 'react'

export interface CaretsFromAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired from the axis: both carets draw in until they nearly touch it, hang a beat, then shoot out away from it
// past their places and ease home. They move rigidly, so the strokes never distort.
const css = `
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__left, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__left { animation: la-carets-from-axis-vertical-fire-left .8s both; }
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__right, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__right { animation: la-carets-from-axis-vertical-fire-right .8s both; }
@keyframes la-carets-from-axis-vertical-fire-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateX(-0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-vertical-fire-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 38% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translateX(0.95px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-vertical .la-carets-from-axis-vertical__left, .la-carets-from-axis-vertical .la-carets-from-axis-vertical__right { animation: none !important; } }
`

export function CaretsFromAxisVerticalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisVerticalIconProps) {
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
      className={`la-carets-from-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v20" />
      <g className="la-carets-from-axis-vertical__right">
        <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      </g>
      <g className="la-carets-from-axis-vertical__left">
        <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
      </g>
    </svg>
  )
}

export default CaretsFromAxisVerticalIcon
