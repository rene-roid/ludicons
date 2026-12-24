import { type SVGProps } from 'react'

export interface BeanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sprouting: a shoot pushes up out of the notch of the bean and opens two seed leaves, stands there for a moment, then folds
// its leaves and draws back in.
const css = `
.la-bean .la-bean__fx-stem { opacity: 0; }
.la-bean .la-bean__fx-leaf-a, .la-bean .la-bean__fx-leaf-b { transform: scale(0); transform-box: view-box; transform-origin: 5.8px 5.8px;; }
.la-bean:hover .la-bean__fx-stem, .la-bean.la-on .la-bean__fx-stem { animation: la-bean-stem 1.15s both; }
.la-bean:hover .la-bean__fx-leaf-a, .la-bean.la-on .la-bean__fx-leaf-a { animation: la-bean-leaf-a 1.15s both; }
.la-bean:hover .la-bean__fx-leaf-b, .la-bean.la-on .la-bean__fx-leaf-b { animation: la-bean-leaf-b 1.15s both; }
@keyframes la-bean-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; }
}
@keyframes la-bean-leaf-a {
  0%, 24% { transform: scale(0) rotate(40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 56.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.8%, 100% { transform: scale(0) rotate(40deg); }
}
@keyframes la-bean-leaf-b {
  0%, 24% { transform: scale(0) rotate(-40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 56.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.8%, 100% { transform: scale(0) rotate(-40deg); }
}
@media (prefers-reduced-motion: reduce) { .la-bean .la-bean__fx-stem, .la-bean .la-bean__fx-leaf-a, .la-bean .la-bean__fx-leaf-b { animation: none !important; } }
`

export function BeanIcon({ size = 24, animate, className, ...props }: BeanIconProps) {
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
      className={`la-bean${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402" />
      <path d="M5.341 10.62a4 4 0 1 0 5.279-5.28" />
      {/* the sprout: a stem out of the notch and two seed leaves */}
      <path className="la-bean__fx-stem" pathLength={1} d="M9 9 5.8 5.8" />
      <path className="la-bean__fx-leaf-a" fill="currentColor" stroke="none" d="M5.8 5.8C5 8.4 2.6 8.8 1 7.2 1.6 4.6 4 4.2 5.8 5.8z" />
      <path className="la-bean__fx-leaf-b" fill="currentColor" stroke="none" d="M5.8 5.8C8.4 5 8.8 2.6 7.2 1 4.6 1.6 4.2 4 5.8 5.8z" />
    </svg>
  )
}

export default BeanIcon
