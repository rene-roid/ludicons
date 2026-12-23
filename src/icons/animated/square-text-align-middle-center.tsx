import type { SVGProps } from 'react'

export interface SquareTextAlignMiddleCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two lines are pulled apart into opposite corners of the box, then clap back together in the middle: the short one is
// pressed up against the long one for a beat and eases off.
const css = `
.la-square-text-align-middle-center:hover .la-square-text-align-middle-center__long, .la-square-text-align-middle-center.la-on .la-square-text-align-middle-center__long { animation: la-square-text-align-middle-center-long .85s both; }
.la-square-text-align-middle-center:hover .la-square-text-align-middle-center__short, .la-square-text-align-middle-center.la-on .la-square-text-align-middle-center__short { animation: la-square-text-align-middle-center-short .85s both; }
@keyframes la-square-text-align-middle-center-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 42% { transform: translate(-1px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { transform: none; }
}
@keyframes la-square-text-align-middle-center-short {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 42% { transform: translate(3px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 68% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-middle-center .la-square-text-align-middle-center__long, .la-square-text-align-middle-center .la-square-text-align-middle-center__short { animation: none !important; } }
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
      <g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-text-align-middle-center__long" d="M8 10h8" />
        <path className="la-square-text-align-middle-center__short" d="M10 14h4" />
      </g>
    </svg>
  )
}

export default SquareTextAlignMiddleCenterIcon
