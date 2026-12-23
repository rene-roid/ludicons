import type { SVGProps } from 'react'

export interface SquareDashedMousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging a selection: the pointer pushes the marquee's free corner up and in until the selection is small, holds, then
// drags it back out to full size, the far edges following it and the dashes appearing as the edges grow.
// The right and bottom edges ride on the pointer's keyframes; the outer dashes blink out while there is no room for them.
const css = `
.la-square-dashed-mouse-pointer:hover .la-square-dashed-mouse-pointer__pointer, .la-square-dashed-mouse-pointer.la-on .la-square-dashed-mouse-pointer__pointer { animation: la-square-dashed-mouse-pointer-drag 1.2s both; }
.la-square-dashed-mouse-pointer:hover .la-square-dashed-mouse-pointer__right, .la-square-dashed-mouse-pointer.la-on .la-square-dashed-mouse-pointer__right { animation: la-square-dashed-mouse-pointer-drag-right 1.2s both; }
.la-square-dashed-mouse-pointer:hover .la-square-dashed-mouse-pointer__bottom, .la-square-dashed-mouse-pointer.la-on .la-square-dashed-mouse-pointer__bottom { animation: la-square-dashed-mouse-pointer-drag-bottom 1.2s both; }
.la-square-dashed-mouse-pointer:hover .la-square-dashed-mouse-pointer__far, .la-square-dashed-mouse-pointer.la-on .la-square-dashed-mouse-pointer__far { animation: la-square-dashed-mouse-pointer-far 1.2s steps(1, end) both; }
.la-square-dashed-mouse-pointer:hover .la-square-dashed-mouse-pointer__near, .la-square-dashed-mouse-pointer.la-on .la-square-dashed-mouse-pointer__near { animation: la-square-dashed-mouse-pointer-near 1.2s steps(1, end) both; }
@keyframes la-square-dashed-mouse-pointer-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 40% { transform: translate(-5px, -5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-dashed-mouse-pointer-drag-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 40% { transform: translate(-5px, 0px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-dashed-mouse-pointer-drag-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 40% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-dashed-mouse-pointer-far {
  0% { opacity: 1; }
  10% { opacity: 0; }
  66%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-mouse-pointer-near {
  0% { opacity: 1; }
  9% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-mouse-pointer .la-square-dashed-mouse-pointer__pointer, .la-square-dashed-mouse-pointer .la-square-dashed-mouse-pointer__right, .la-square-dashed-mouse-pointer .la-square-dashed-mouse-pointer__bottom, .la-square-dashed-mouse-pointer .la-square-dashed-mouse-pointer__far, .la-square-dashed-mouse-pointer .la-square-dashed-mouse-pointer__near { animation: none !important; } }
`

export function SquareDashedMousePointerIcon({ size = 24, animate, className, ...props }: SquareDashedMousePointerIconProps) {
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
      className={`la-square-dashed-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-dashed-mouse-pointer__pointer" d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 3h1" />
      <path d="M3 9v1" />
      <path className="la-square-dashed-mouse-pointer__far" d="M14 3h1" />
      <path className="la-square-dashed-mouse-pointer__far" d="M3 14v1" />
      <g className="la-square-dashed-mouse-pointer__right">
        <path d="M19 3a2 2 0 0 1 2 2" />
        <path className="la-square-dashed-mouse-pointer__near" d="M21 9v2" />
      </g>
      <g className="la-square-dashed-mouse-pointer__bottom">
        <path d="M5 21a2 2 0 0 1-2-2" />
        <path className="la-square-dashed-mouse-pointer__near" d="M9 21h2" />
      </g>
    </svg>
  )
}

export default SquareDashedMousePointerIcon
