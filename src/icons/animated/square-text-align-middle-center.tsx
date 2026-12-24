import type { SVGProps } from 'react'

export interface SquareTextAlignMiddleCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Text set middle center: the two lines draw in in the middle and become one point there; from it the first line is
// set again, running out both ways from the middle, so that it stays centred; then it makes room for a second one and
// the pair stays centred. The second line is always hidden under the first until it comes out.
const css = `
.la-square-text-align-middle-center:hover .la-square-text-align-middle-center__one, .la-square-text-align-middle-center.la-on .la-square-text-align-middle-center__one { animation: la-square-text-align-middle-center-one 0.9s both; }
.la-square-text-align-middle-center:hover .la-square-text-align-middle-center__two, .la-square-text-align-middle-center.la-on .la-square-text-align-middle-center__two { animation: la-square-text-align-middle-center-two 0.9s both; }
@keyframes la-square-text-align-middle-center-one {
  0% { transform: none; stroke-dasharray: 8 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  26.67%, 32.22% { transform: translateY(2px); stroke-dasharray: 0.01 60; stroke-dashoffset: -3.995; animation-timing-function: cubic-bezier(.35, 0, .15, 1); }
  58.89% { transform: translateY(2px); stroke-dasharray: 8 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.89%, 100% { transform: none; stroke-dasharray: 8 60; stroke-dashoffset: 0; }
}
@keyframes la-square-text-align-middle-center-two {
  0% { transform: none; stroke-dasharray: 4 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  26.67% { transform: translateY(-2px); stroke-dasharray: 0.01 60; stroke-dashoffset: -1.995; animation-timing-function: linear; }
  58.89% { transform: translateY(-2px); stroke-dasharray: 0.01 60; stroke-dashoffset: -1.995; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.89%, 100% { transform: none; stroke-dasharray: 4 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-middle-center .la-square-text-align-middle-center__one, .la-square-text-align-middle-center .la-square-text-align-middle-center__two { animation: none !important; } }
`

export function SquareTextAlignMiddleCenterIcon({ size = 24, animate, className, ...props }: SquareTextAlignMiddleCenterIconProps) {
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
      className={`la-square-text-align-middle-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-text-align-middle-center__one" d="M8 10h8" />
      <path className="la-square-text-align-middle-center__two" d="M10 14h4" />
    </svg>
  )
}

export default SquareTextAlignMiddleCenterIcon
