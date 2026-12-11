import type { SVGProps } from 'react'

export interface CaretsFromAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fired off the axis: both carets crouch onto the axis, then are shot away from it, left and right, fading as
// they leave the frame (the svg lets them leave whole); the solid axis is the launch rail and holds still
// (the two pushes cancel). Fresh carets then grow out on each side of the axis and ease out into place.
const css = `
.la-carets-from-axis-vertical { overflow: visible; }
.la-carets-from-axis-vertical__left { transform-box: view-box; transform-origin: 8px 12px; }
.la-carets-from-axis-vertical__right { transform-box: view-box; transform-origin: 16px 12px; }
.la-carets-from-axis-vertical__left-squash { transform-box: view-box; transform-origin: 8px 12px; }
.la-carets-from-axis-vertical__right-squash { transform-box: view-box; transform-origin: 16px 12px; }
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__left, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__left { animation: la-carets-from-axis-vertical-fire-left .9s both; }
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__right, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__right { animation: la-carets-from-axis-vertical-fire-right .9s both; }
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__left-squash, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__left-squash,
.la-carets-from-axis-vertical:hover .la-carets-from-axis-vertical__right-squash, .la-carets-from-axis-vertical.la-on .la-carets-from-axis-vertical__right-squash { animation: la-carets-from-axis-vertical-crouch .9s both; }
@keyframes la-carets-from-axis-vertical-fire-left {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateX(-4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateX(-7.5px); opacity: 0; }
  33.1%, 38% { transform: translateX(2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-vertical-fire-right {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-1px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: translateX(4px); opacity: 1; animation-timing-function: ease-out; }
  33% { transform: translateX(7.5px); opacity: 0; }
  33.1%, 38% { transform: translateX(-2px) scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44% { opacity: 1; }
  86%, 100% { transform: none; opacity: 1; }
}
@keyframes la-carets-from-axis-vertical-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: scaleX(.9); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  25% { transform: scaleX(1.12); }
  31%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-vertical .la-carets-from-axis-vertical__left, .la-carets-from-axis-vertical .la-carets-from-axis-vertical__right, .la-carets-from-axis-vertical .la-carets-from-axis-vertical__left-squash, .la-carets-from-axis-vertical .la-carets-from-axis-vertical__right-squash { animation: none !important; } }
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
        <g className="la-carets-from-axis-vertical__right-squash">
          <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
        </g>
      </g>
      <g className="la-carets-from-axis-vertical__left">
        <g className="la-carets-from-axis-vertical__left-squash">
          <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisVerticalIcon
