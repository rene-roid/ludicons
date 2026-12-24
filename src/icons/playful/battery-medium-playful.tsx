import type { SVGProps } from 'react'

export interface BatteryMediumPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// So-so: the two bars turn out to be its eyes. They draw together in the middle, glance over at the empty side,
// blink, and a flat mouth settles for half a smile: half charged is good enough. Then they go back to being bars.
const css = `
.la-battery-medium-playful .la-battery-medium-playful__fx-flat, .la-battery-medium-playful .la-battery-medium-playful__fx-smile { opacity: 0; }
.la-battery-medium-playful .la-battery-medium-playful__eye-l { transform-box: fill-box; transform-origin: center; }
.la-battery-medium-playful .la-battery-medium-playful__eye-r { transform-box: fill-box; transform-origin: center; }
.la-battery-medium-playful:hover .la-battery-medium-playful__eye-l, .la-battery-medium-playful.la-on .la-battery-medium-playful__eye-l { animation: la-battery-medium-playful-eye-l 1250ms both; }
.la-battery-medium-playful:hover .la-battery-medium-playful__eye-r, .la-battery-medium-playful.la-on .la-battery-medium-playful__eye-r { animation: la-battery-medium-playful-eye-r 1250ms both; }
.la-battery-medium-playful:hover .la-battery-medium-playful__fx-flat, .la-battery-medium-playful.la-on .la-battery-medium-playful__fx-flat { animation: la-battery-medium-playful-fx-flat 1250ms both; }
.la-battery-medium-playful:hover .la-battery-medium-playful__fx-smile, .la-battery-medium-playful.la-on .la-battery-medium-playful__fx-smile { animation: la-battery-medium-playful-fx-smile 1250ms both; }
@keyframes la-battery-medium-playful-eye-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { transform: translate(1px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  20.8% { transform: translate(1px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2% { transform: translate(2.2px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  38.4% { transform: translate(2.2px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { transform: translate(1px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  51.2% { transform: translate(1px, -2px) scale(1, 0.15); animation-timing-function: steps(1, end); }
  57.6% { transform: translate(1px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  76.8% { transform: translate(1px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-medium-playful-eye-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { transform: translate(3px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  20.8% { transform: translate(3px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2% { transform: translate(4.2px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  38.4% { transform: translate(4.2px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { transform: translate(3px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  51.2% { transform: translate(3px, -2px) scale(1, 0.15); animation-timing-function: steps(1, end); }
  57.6% { transform: translate(3px, -2px) scale(1, 0.62); animation-timing-function: steps(1, end); }
  76.8% { transform: translate(3px, -2px) scale(1, 0.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-medium-playful-fx-flat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.4% { opacity: 1; animation-timing-function: steps(1, end); }
  57.6% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-battery-medium-playful-fx-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.6% { opacity: 1; animation-timing-function: steps(1, end); }
  77.6% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-medium-playful .la-battery-medium-playful__eye-l, .la-battery-medium-playful .la-battery-medium-playful__eye-r, .la-battery-medium-playful .la-battery-medium-playful__fx-flat, .la-battery-medium-playful .la-battery-medium-playful__fx-smile { animation: none !important; } }
`

export function BatteryMediumPlayfulIcon({ size = 24, animate, className, ...props }: BatteryMediumPlayfulIconProps) {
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
      className={`la-battery-medium-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-battery-medium-playful__eye-r" d="M10 14v-4" />
      <path d="M22 14v-4" />
      <path className="la-battery-medium-playful__eye-l" d="M6 14v-4" />
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path className="la-battery-medium-playful__fx-flat" strokeWidth={1.8} d="M8 14.6h4" />
      <path className="la-battery-medium-playful__fx-smile" strokeWidth={1.8} d="M7.8 14.5q3.6.9 4.8-1.3" />
    </svg>
  )
}

export default BatteryMediumPlayfulIcon
