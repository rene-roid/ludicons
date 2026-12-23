import type { SVGProps } from 'react'

export interface SquareMousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A button is clicked: the pointer glides in from the corner and the box closes up behind it into a whole button; it
// clicks, pinching in toward its tip while the button sinks 1px under it, lets go, and glides back out to its corner.
// The closing corner is a stand-in drawn on from the end of the open outline.
const css = `
.la-square-mouse-pointer .la-square-mouse-pointer__pointer { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-square-mouse-pointer .la-square-mouse-pointer__fx-corner { opacity: 0; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__press, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__press { animation: la-square-mouse-pointer-press 1.15s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__pointer, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__pointer { animation: la-square-mouse-pointer-click 1.15s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__fx-corner, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__fx-corner { animation: la-square-mouse-pointer-close 1.15s both; }
@keyframes la-square-mouse-pointer-press {
  0%, 43.9% { transform: none; animation-timing-function: steps(1, end); }
  44%, 52% { transform: translate(0, 1px); animation-timing-function: steps(1, end); }
  52.1%, 100% { transform: none; }
}
@keyframes la-square-mouse-pointer-click {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 38% { transform: translate(-4.2px, -4.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 52% { transform: translate(-4.2px, -3.2px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 62% { transform: translate(-4.2px, -4.2px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-mouse-pointer-close {
  0%, 14% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  14.1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: ease-out; }
  32%, 63% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  75% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-mouse-pointer .la-square-mouse-pointer__press, .la-square-mouse-pointer .la-square-mouse-pointer__pointer, .la-square-mouse-pointer .la-square-mouse-pointer__fx-corner { animation: none !important; } }
`

export function SquareMousePointerIcon({ size = 24, animate, className, ...props }: SquareMousePointerIconProps) {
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
      className={`la-square-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-mouse-pointer__press">
        <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
        <path className="la-square-mouse-pointer__fx-corner" pathLength={1} d="M21 11v8a2 2 0 0 1-2 2h-8" />
      </g>
      <path className="la-square-mouse-pointer__pointer" d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
    </svg>
  )
}

export default SquareMousePointerIcon
