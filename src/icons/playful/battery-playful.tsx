import type { SVGProps } from 'react'

export interface BatteryPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Runs flat: three bars of charge pop up, then they are used up one after another; the last one flickers, and the
// battery dies: two crossed-out eyes and a flat mouth as it slumps, before it picks itself up, empty.
const css = `
.la-battery-playful .la-battery-playful__fx-b0, .la-battery-playful .la-battery-playful__fx-b1, .la-battery-playful .la-battery-playful__fx-b2, .la-battery-playful .la-battery-playful__fx-dead { opacity: 0; }
.la-battery-playful .la-battery-playful__fx-b0 { transform-box: fill-box; transform-origin: center; }
.la-battery-playful .la-battery-playful__fx-b1 { transform-box: fill-box; transform-origin: center; }
.la-battery-playful .la-battery-playful__fx-b2 { transform-box: fill-box; transform-origin: center; }
.la-battery-playful .la-battery-playful__fx-dead { transform-box: view-box; transform-origin: 10px 12px; }
.la-battery-playful:hover .la-battery-playful__cell, .la-battery-playful.la-on .la-battery-playful__cell { animation: la-battery-playful-cell 1250ms both; }
.la-battery-playful:hover .la-battery-playful__fx-b0, .la-battery-playful.la-on .la-battery-playful__fx-b0 { animation: la-battery-playful-fx-b0 1250ms both; }
.la-battery-playful:hover .la-battery-playful__fx-b1, .la-battery-playful.la-on .la-battery-playful__fx-b1 { animation: la-battery-playful-fx-b1 1250ms both; }
.la-battery-playful:hover .la-battery-playful__fx-b2, .la-battery-playful.la-on .la-battery-playful__fx-b2 { animation: la-battery-playful-fx-b2 1250ms both; }
.la-battery-playful:hover .la-battery-playful__fx-dead, .la-battery-playful.la-on .la-battery-playful__fx-dead { animation: la-battery-playful-fx-dead 1250ms both; }
@keyframes la-battery-playful-cell {
  0% { transform: none; animation-timing-function: steps(1, end); }
  62.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translate(0, 1.6px); animation-timing-function: steps(1, end); }
  81.6% { transform: translate(0, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-playful-fx-b0 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.4% { opacity: 1; transform: scale(1, 0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  49.6% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  58.4% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-battery-playful-fx-b1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: scale(1, 0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.8% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-battery-playful-fx-b2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; transform: scale(1, 0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-battery-playful-fx-dead {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  61.6% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.8% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-playful .la-battery-playful__cell, .la-battery-playful .la-battery-playful__fx-b0, .la-battery-playful .la-battery-playful__fx-b1, .la-battery-playful .la-battery-playful__fx-b2, .la-battery-playful .la-battery-playful__fx-dead { animation: none !important; } }
`

export function BatteryPlayfulIcon({ size = 24, animate, className, ...props }: BatteryPlayfulIconProps) {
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
      className={`la-battery-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-playful__cell">
        <path d="M22 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
        <path className="la-battery-playful__fx-b0" d="M6 10v4" />
        <path className="la-battery-playful__fx-b1" d="M10 10v4" />
        <path className="la-battery-playful__fx-b2" d="M14 10v4" />
        <path className="la-battery-playful__fx-dead" strokeWidth={1.7} d="m5.7 9.4 2.8 2.8m0-2.8-2.8 2.8M11.5 9.4l2.8 2.8m0-2.8-2.8 2.8M8 14.9h4" />
      </g>
    </svg>
  )
}

export default BatteryPlayfulIcon
