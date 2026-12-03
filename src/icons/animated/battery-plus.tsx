import type { SVGProps } from 'react'

export interface BatteryPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power added: the plus is pressed in like a button, held a beat, then springs back out past its size
// with a twist; the battery jumps with the charge and the terminal sparks.
const css = `
.la-battery-plus__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-plus__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-plus__plus { transform-box: view-box; transform-origin: 10px 12px; }
.la-battery-plus:hover .la-battery-plus__cell, .la-battery-plus.la-on .la-battery-plus__cell { animation: la-battery-plus-jolt 1s ease-in-out both; }
.la-battery-plus:hover .la-battery-plus__nub, .la-battery-plus.la-on .la-battery-plus__nub { animation: la-battery-plus-spark 1s ease-in-out both; }
.la-battery-plus:hover .la-battery-plus__plus, .la-battery-plus.la-on .la-battery-plus__plus { animation: la-battery-plus-press 1s both; }
@keyframes la-battery-plus-jolt {
  0% { transform: none; }
  43.5% { transform: none; }
  46.5% { transform: translateY(-1.4px); }
  50% { transform: translateY(0.7px); }
  53.5% { transform: translateY(-0.3px); }
  57% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-plus-spark {
  0% { transform: none; }
  43.5% { transform: none; }
  46.5% { transform: scaleY(1.5); }
  51% { transform: scaleY(0.85); }
  55% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-plus-press {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 34% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { transform: scale(1.35) rotate(9deg); animation-timing-function: ease-in-out; }
  58% { transform: scale(.92) rotate(-4deg); animation-timing-function: ease-in-out; }
  70% { transform: scale(1.04) rotate(2deg); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-plus .la-battery-plus__cell, .la-battery-plus .la-battery-plus__nub, .la-battery-plus .la-battery-plus__plus { animation: none !important; } }
`

export function BatteryPlusIcon({ size = 24, animate, className, ...props }: BatteryPlusIconProps) {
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
      className={`la-battery-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-plus__cell">
        <g className="la-battery-plus__plus">
          <path d="M10 9v6" />
          <path d="M7 12h6" />
        </g>
        <path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605" />
        <path className="la-battery-plus__nub" d="M22 14v-4" />
        <path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
      </g>
    </svg>
  )
}

export default BatteryPlusIcon
