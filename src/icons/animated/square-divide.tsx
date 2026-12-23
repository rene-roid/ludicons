import type { SVGProps } from 'react'

export interface SquareDivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Division: the bar draws in to the middle and both dots gather there with it into one round ball. Then the bar slices
// out through the ball and splits it in two: the halves are flung apart, up and down, hang there a beat, and ease back in
// to be the sign's dots. The bar is cut from its own centre with a dash, so its caps stay round.
const css = `
.la-square-divide .la-square-divide__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-square-divide .la-square-divide__bottom { transform-box: view-box; transform-origin: 12px 16px; }
.la-square-divide:hover .la-square-divide__bar, .la-square-divide.la-on .la-square-divide__bar { animation: la-square-divide-slice 1s both; }
.la-square-divide:hover .la-square-divide__top, .la-square-divide.la-on .la-square-divide__top { animation: la-square-divide-top 1s both; }
.la-square-divide:hover .la-square-divide__bottom, .la-square-divide.la-on .la-square-divide__bottom { animation: la-square-divide-bottom 1s both; }
@keyframes la-square-divide-slice {
  0% { stroke-dasharray: 9 30; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26%, 38% { stroke-dasharray: 0.1 30; stroke-dashoffset: -3.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 9 30; stroke-dashoffset: 0; }
}
@keyframes la-square-divide-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 38% { transform: translateY(4px) scale(2.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 60% { transform: translateY(-1.2px) scale(1.4); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-divide-bottom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 38% { transform: translateY(-4px) scale(2.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 60% { transform: translateY(1.2px) scale(1.4); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-divide .la-square-divide__bar, .la-square-divide .la-square-divide__top, .la-square-divide .la-square-divide__bottom { animation: none !important; } }
`

export function SquareDivideIcon({ size = 24, animate, className, ...props }: SquareDivideIconProps) {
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
      className={`la-square-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <line className="la-square-divide__bar" x1="8" x2="16" y1="12" y2="12" />
      <line className="la-square-divide__bottom" x1="12" x2="12" y1="16" y2="16" />
      <line className="la-square-divide__top" x1="12" x2="12" y1="8" y2="8" />
    </svg>
  )
}

export default SquareDivideIcon
