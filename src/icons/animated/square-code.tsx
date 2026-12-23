import type { SVGProps } from 'react'

export interface SquareCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing code into the box: the two brackets are squeezed shut into one diamond, the walls drawing in with them, then a
// slash is struck between them, </>, and the box bursts wider to make room. The slash is deleted and it all closes up again.
// Two stand-in halves, overlapping along the top and bottom edges, let the box change width without bending a corner.
const css = `
.la-square-code .la-square-code__fx-left, .la-square-code .la-square-code__fx-right, .la-square-code .la-square-code__fx-slash { opacity: 0; }
.la-square-code:hover .la-square-code__box, .la-square-code.la-on .la-square-code__box { animation: la-square-code-hide 1.1s both; }
.la-square-code:hover .la-square-code__fx-left, .la-square-code.la-on .la-square-code__fx-left { animation: la-square-code-show 1.1s steps(1, end) both, la-square-code-wall-left 1.1s both; }
.la-square-code:hover .la-square-code__fx-right, .la-square-code.la-on .la-square-code__fx-right { animation: la-square-code-show 1.1s steps(1, end) both, la-square-code-wall-right 1.1s both; }
.la-square-code:hover .la-square-code__left, .la-square-code.la-on .la-square-code__left { animation: la-square-code-left 1.1s both; }
.la-square-code:hover .la-square-code__right, .la-square-code.la-on .la-square-code__right { animation: la-square-code-right 1.1s both; }
.la-square-code:hover .la-square-code__fx-slash, .la-square-code.la-on .la-square-code__fx-slash { animation: la-square-code-write 1.1s both; }
@keyframes la-square-code-wall-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-code-wall-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 62% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-code-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 1; }
}
@keyframes la-square-code-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-square-code-write {
  0%, 27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  40%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; }
}
@media (prefers-reduced-motion: reduce) { .la-square-code .la-square-code__box, .la-square-code .la-square-code__fx-left, .la-square-code .la-square-code__fx-right, .la-square-code .la-square-code__left, .la-square-code .la-square-code__right, .la-square-code .la-square-code__fx-slash { animation: none !important; } }
`

export function SquareCodeIcon({ size = 24, animate, className, ...props }: SquareCodeIconProps) {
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
      className={`la-square-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square-code__box" width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-code__fx-left" d="M14.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9.5" />
      <path className="la-square-code__fx-right" d="M9.5 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9.5" />
      <path className="la-square-code__left" d="m10 9-3 3 3 3" />
      <path className="la-square-code__right" d="m14 15 3-3-3-3" />
      <path className="la-square-code__fx-slash" pathLength={1} d="m13 8-2 8" />
    </svg>
  )
}

export default SquareCodeIcon
