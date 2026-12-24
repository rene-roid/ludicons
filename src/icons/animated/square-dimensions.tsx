import { type SVGProps } from 'react'

export interface SquareDimensionsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sized: the two corner marks close up into one small box, which is pulled out to its full width first and then to
// its full height, until the corners stand apart again.
const css = `
.la-square-dimensions:hover .la-square-dimensions__near, .la-square-dimensions.la-on .la-square-dimensions__near { animation: la-square-dimensions-near 0.94s both; }
.la-square-dimensions:hover .la-square-dimensions__far, .la-square-dimensions.la-on .la-square-dimensions__far { animation: la-square-dimensions-far 0.94s both; }
@keyframes la-square-dimensions-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 32.98% { transform: translate(2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.45%, 63.83% { transform: translate(0px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.74%, 100% { transform: none; }
}
@keyframes la-square-dimensions-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 32.98% { transform: translate(-2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.45%, 63.83% { transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dimensions .la-square-dimensions__near, .la-square-dimensions .la-square-dimensions__far { animation: none !important; } }
`

export function SquareDimensionsIcon({ size = 24, animate, className, ...props }: SquareDimensionsIconProps) {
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
      className={`la-square-dimensions${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-dimensions__near" d="M12 7H7v5" />
      <path className="la-square-dimensions__far" d="M12 17h5v-5" />
    </svg>
  )
}

export default SquareDimensionsIcon
