import type { SVGProps } from 'react'

export interface SquareTextAlignTopLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The text block is carried to the opposite side of the box, then flung into the top-left corner, one line after the other;
// the box is tipped over that corner by the hit and eases level again.
const css = `
.la-square-text-align-top-left .la-square-text-align-top-left__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-text-align-top-left:hover .la-square-text-align-top-left__box, .la-square-text-align-top-left.la-on .la-square-text-align-top-left__box { animation: la-square-text-align-top-left-knock 1s both; }
.la-square-text-align-top-left:hover .la-square-text-align-top-left__long, .la-square-text-align-top-left.la-on .la-square-text-align-top-left__long { animation: la-square-text-align-top-left-long 1s both; }
.la-square-text-align-top-left:hover .la-square-text-align-top-left__short, .la-square-text-align-top-left.la-on .la-square-text-align-top-left__short { animation: la-square-text-align-top-left-short 1s both; }
@keyframes la-square-text-align-top-left-knock {
  0%, 47% { transform: none; animation-timing-function: ease-out; }
  55%, 63% { transform: translate(-1px, -1px) rotate(7deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-square-text-align-top-left-long {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 34% { transform: translate(2px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@keyframes la-square-text-align-top-left-short {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 39% { transform: translate(7px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-top-left .la-square-text-align-top-left__box, .la-square-text-align-top-left .la-square-text-align-top-left__long, .la-square-text-align-top-left .la-square-text-align-top-left__short { animation: none !important; } }
`

export function SquareTextAlignTopLeftIcon({ size = 24, animate, className, ...props }: SquareTextAlignTopLeftIconProps) {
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
      className={`la-square-text-align-top-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-text-align-top-left__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-text-align-top-left__long" d="M7 7h8" />
        <path className="la-square-text-align-top-left__short" d="M7 11h3" />
      </g>
    </svg>
  )
}

export default SquareTextAlignTopLeftIcon
