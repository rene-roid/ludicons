import type { SVGProps } from 'react'

export interface SquareTextAlignBottomCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The text block is carried to the opposite side of the box, then flung into the floor, one line after the other;
// the box is knocked that way by the hit and eases level again.
const css = `
.la-square-text-align-bottom-center .la-square-text-align-bottom-center__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-text-align-bottom-center:hover .la-square-text-align-bottom-center__box, .la-square-text-align-bottom-center.la-on .la-square-text-align-bottom-center__box { animation: la-square-text-align-bottom-center-knock 1s both; }
.la-square-text-align-bottom-center:hover .la-square-text-align-bottom-center__long, .la-square-text-align-bottom-center.la-on .la-square-text-align-bottom-center__long { animation: la-square-text-align-bottom-center-long 1s both; }
.la-square-text-align-bottom-center:hover .la-square-text-align-bottom-center__short, .la-square-text-align-bottom-center.la-on .la-square-text-align-bottom-center__short { animation: la-square-text-align-bottom-center-short 1s both; }
@keyframes la-square-text-align-bottom-center-knock {
  0%, 47% { transform: none; animation-timing-function: ease-out; }
  55%, 63% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-square-text-align-bottom-center-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 39% { transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { transform: none; }
}
@keyframes la-square-text-align-bottom-center-short {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 34% { transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-bottom-center .la-square-text-align-bottom-center__box, .la-square-text-align-bottom-center .la-square-text-align-bottom-center__long, .la-square-text-align-bottom-center .la-square-text-align-bottom-center__short { animation: none !important; } }
`

export function SquareTextAlignBottomCenterIcon({ size = 24, animate, className, ...props }: SquareTextAlignBottomCenterIconProps) {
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
      className={`la-square-text-align-bottom-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-text-align-bottom-center__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-text-align-bottom-center__long" d="M8 13h8" />
        <path className="la-square-text-align-bottom-center__short" d="M10 17h4" />
      </g>
    </svg>
  )
}

export default SquareTextAlignBottomCenterIcon
