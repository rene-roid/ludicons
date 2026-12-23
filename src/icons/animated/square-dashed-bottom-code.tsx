import type { SVGProps } from 'react'

export interface SquareDashedBottomCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing code into the box (as square-code): the two brackets are squeezed shut into one diamond, the walls drawing in with
// them, then a slash is struck between them, </>, and the box bursts wider to make room, its dashed bottom edge stretching
// apart. The slash is deleted and it all closes up again. Two stand-in halves, overlapping along the top edge, let the box
// change width without bending a corner.
const css = `
.la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-slash { opacity: 0; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__box, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__box { animation: la-square-dashed-bottom-code-hide 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__fx-left, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__fx-left { animation: la-square-dashed-bottom-code-show 1.1s steps(1, end) both, la-square-dashed-bottom-code-wall-left 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__fx-right, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__fx-right { animation: la-square-dashed-bottom-code-show 1.1s steps(1, end) both, la-square-dashed-bottom-code-wall-right 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__dash-left, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__dash-left { animation: la-square-dashed-bottom-code-dash-left 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__dash-right, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__dash-right { animation: la-square-dashed-bottom-code-dash-right 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__left { animation: la-square-dashed-bottom-code-left 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__right { animation: la-square-dashed-bottom-code-right 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__fx-slash, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__fx-slash { animation: la-square-dashed-bottom-code-write 1.1s both; }
@keyframes la-square-dashed-bottom-code-wall-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-wall-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-dash-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(0.3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(-0.7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-dash-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(-0.3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(0.7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-bottom-code-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-bottom-code-write {
  0%, 27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  40%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-bottom-code .la-square-dashed-bottom-code__box, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__dash-left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__dash-right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-slash { animation: none !important; } }
`

export function SquareDashedBottomCodeIcon({ size = 24, animate, className, ...props }: SquareDashedBottomCodeIconProps) {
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
      className={`la-square-dashed-bottom-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-dashed-bottom-code__left" d="M10 9.5 8 12l2 2.5" />
      <path className="la-square-dashed-bottom-code__dash-right" d="M14 21h1" />
      <path className="la-square-dashed-bottom-code__right" d="m14 9.5 2 2.5-2 2.5" />
      <path className="la-square-dashed-bottom-code__box" d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
      <path className="la-square-dashed-bottom-code__dash-left" d="M9 21h1" />
      <path className="la-square-dashed-bottom-code__fx-left" d="M14.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2" />
      <path className="la-square-dashed-bottom-code__fx-right" d="M9.5 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
      <path className="la-square-dashed-bottom-code__fx-slash" pathLength={1} d="m13 8-2 8" />
    </svg>
  )
}

export default SquareDashedBottomCodeIcon
