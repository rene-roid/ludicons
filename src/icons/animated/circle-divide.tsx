import type { SVGProps } from 'react'

export interface CircleDivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Division: the bar draws in to the middle and both dots gather there with it into one big round ball. Then the bar slices
// out through the ball and splits it in two: the halves are flung apart, up and down, hang there a beat, and ease back in
// to be the sign's dots. The bar is cut from its own centre with a dash, so its caps stay round.
const css = `
.la-circle-divide .la-circle-divide__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-circle-divide .la-circle-divide__bottom { transform-box: view-box; transform-origin: 12px 16px; }
.la-circle-divide:hover .la-circle-divide__bar, .la-circle-divide.la-on .la-circle-divide__bar { animation: la-circle-divide-slice 1s both; }
.la-circle-divide:hover .la-circle-divide__top, .la-circle-divide.la-on .la-circle-divide__top { animation: la-circle-divide-top 1s both; }
.la-circle-divide:hover .la-circle-divide__bottom, .la-circle-divide.la-on .la-circle-divide__bottom { animation: la-circle-divide-bottom 1s both; }
@keyframes la-circle-divide-slice {
  0% { stroke-dasharray: 9 30; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  16%, 36% { stroke-dasharray: 0.1 30; stroke-dashoffset: -3.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 9 30; stroke-dashoffset: 0; }
}
@keyframes la-circle-divide-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 36% { transform: translateY(4px) scale(3.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 64% { transform: translateY(-1px) scale(1.7); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-circle-divide-bottom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 36% { transform: translateY(-4px) scale(3.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 64% { transform: translateY(1px) scale(1.7); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-divide .la-circle-divide__bar, .la-circle-divide .la-circle-divide__top, .la-circle-divide .la-circle-divide__bottom { animation: none !important; } }
`

export function CircleDivideIcon({ size = 24, animate, className, ...props }: CircleDivideIconProps) {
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
      className={`la-circle-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-divide__bar" x1="8" x2="16" y1="12" y2="12" />
      <line className="la-circle-divide__bottom" x1="12" x2="12" y1="16" y2="16" />
      <line className="la-circle-divide__top" x1="12" x2="12" y1="8" y2="8" />
    </svg>
  )
}

export default CircleDivideIcon
