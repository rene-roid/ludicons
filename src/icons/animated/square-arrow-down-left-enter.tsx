import type { SVGProps } from 'react'

export interface SquareArrowDownLeftEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Way in: the arrow is pulled right out through the opening and waits at the door, then darts in; the box catches
// it and is carried 2u along by the blow, arrow and all, before both ease home. It is the -exit icons' cannon
// played the other way round. The arrow starts outside the box, so it is meant to leave the frame (overflow:
// visible).
const css = `
.la-square-arrow-down-left-enter { overflow: visible; }
.la-square-arrow-down-left-enter:hover .la-square-arrow-down-left-enter__arrow, .la-square-arrow-down-left-enter.la-on .la-square-arrow-down-left-enter__arrow { animation: la-square-arrow-down-left-enter-dart 1.1s both; }
.la-square-arrow-down-left-enter:hover .la-square-arrow-down-left-enter__box, .la-square-arrow-down-left-enter.la-on .la-square-arrow-down-left-enter__box { animation: la-square-arrow-down-left-enter-catch 1.1s both; }
@keyframes la-square-arrow-down-left-enter-dart {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  28%, 36% { transform: translate(8px, -8px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  48% { transform: none; animation-timing-function: linear; }
  51%, 61% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-left-enter-catch {
  0%, 48% { transform: none; animation-timing-function: linear; }
  51%, 61% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-left-enter .la-square-arrow-down-left-enter__arrow, .la-square-arrow-down-left-enter .la-square-arrow-down-left-enter__box { animation: none !important; } }
`

export function SquareArrowDownLeftEnterIcon({ size = 24, animate, className, ...props }: SquareArrowDownLeftEnterIconProps) {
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
      className={`la-square-arrow-down-left-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-arrow-down-left-enter__box" d="M21 8.67V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.33" />
      <g className="la-square-arrow-down-left-enter__arrow">
        <path d="M11 7v6h6" />
        <path d="m20 4-9 9" />
      </g>
    </svg>
  )
}

export default SquareArrowDownLeftEnterIcon
