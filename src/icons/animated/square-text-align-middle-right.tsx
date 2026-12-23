import type { SVGProps } from 'react'

export interface SquareTextAlignMiddleRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The text block is carried to the opposite side of the box, then flung into the right wall, one line after the other;
// the box is knocked that way by the hit and eases level again.
const css = `
.la-square-text-align-middle-right .la-square-text-align-middle-right__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-text-align-middle-right:hover .la-square-text-align-middle-right__box, .la-square-text-align-middle-right.la-on .la-square-text-align-middle-right__box { animation: la-square-text-align-middle-right-knock 1s both; }
.la-square-text-align-middle-right:hover .la-square-text-align-middle-right__long, .la-square-text-align-middle-right.la-on .la-square-text-align-middle-right__long { animation: la-square-text-align-middle-right-long 1s both; }
.la-square-text-align-middle-right:hover .la-square-text-align-middle-right__short, .la-square-text-align-middle-right.la-on .la-square-text-align-middle-right__short { animation: la-square-text-align-middle-right-short 1s both; }
@keyframes la-square-text-align-middle-right-knock {
  0%, 47% { transform: none; animation-timing-function: ease-out; }
  50%, 58% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-square-text-align-middle-right-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 34% { transform: translate(-2px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@keyframes la-square-text-align-middle-right-short {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 34% { transform: translate(-6px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-middle-right .la-square-text-align-middle-right__box, .la-square-text-align-middle-right .la-square-text-align-middle-right__long, .la-square-text-align-middle-right .la-square-text-align-middle-right__short { animation: none !important; } }
`

export function SquareTextAlignMiddleRightIcon({ size = 24, animate, className, ...props }: SquareTextAlignMiddleRightIconProps) {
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
      className={`la-square-text-align-middle-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-text-align-middle-right__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-text-align-middle-right__long" d="M9 10h8" />
        <path className="la-square-text-align-middle-right__short" d="M13 14h4" />
      </g>
    </svg>
  )
}

export default SquareTextAlignMiddleRightIcon
