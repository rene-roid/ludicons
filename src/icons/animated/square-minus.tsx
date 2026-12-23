import type { SVGProps } from 'react'

export interface SquareMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse toggle: the minus swings a second bar up a quarter turn and stands there as a plus, then the upright drops
// flat again at full speed and the box takes the slap with a rigid 1px dip. The second bar is a copy lying on the first.
const css = `
.la-square-minus .la-square-minus__fx-upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-minus .la-square-minus__fx-upright { opacity: 0; }
.la-square-minus:hover .la-square-minus__box, .la-square-minus.la-on .la-square-minus__box { animation: la-square-minus-slap .95s both; }
.la-square-minus:hover .la-square-minus__fx-upright, .la-square-minus.la-on .la-square-minus__fx-upright { animation: la-square-minus-toggle .95s both; }
@keyframes la-square-minus-slap {
  0%, 59% { transform: none; animation-timing-function: steps(1, end); }
  60%, 66% { transform: translateY(1px); animation-timing-function: ease-out; }
  80%, 100% { transform: none; }
}
@keyframes la-square-minus-toggle {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 44% { opacity: 1; transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-minus .la-square-minus__box, .la-square-minus .la-square-minus__fx-upright { animation: none !important; } }
`

export function SquareMinusIcon({ size = 24, animate, className, ...props }: SquareMinusIconProps) {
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
      className={`la-square-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-minus__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M8 12h8" />
        <path className="la-square-minus__fx-upright" d="M8 12h8" />
      </g>
    </svg>
  )
}

export default SquareMinusIcon
