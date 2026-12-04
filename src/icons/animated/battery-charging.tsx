import type { SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Discharge, then charge: the bolt drains away from the top down and out through the gap in the bottom as
// the battery sinks, tired; it sits empty a beat, then it is plugged in: the terminal sparks and the bolt
// refills from the bottom up in three pumps, a third at a time, the battery perking up with each one, and the
// last pump tops it off so it jumps and the bolt flashes.
const css = `
.la-battery-charging__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-charging__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-charging__bolt { transform-box: fill-box; transform-origin: center; }
.la-battery-charging:hover .la-battery-charging__cell, .la-battery-charging.la-on .la-battery-charging__cell { animation: la-battery-charging-perk 1.25s both; }
.la-battery-charging:hover .la-battery-charging__nub, .la-battery-charging.la-on .la-battery-charging__nub { animation: la-battery-charging-spark 1.25s both; }
.la-battery-charging:hover .la-battery-charging__bolt, .la-battery-charging.la-on .la-battery-charging__bolt { animation: la-battery-charging-level 1.25s both; }
@keyframes la-battery-charging-level {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.45, 0, .8, .6); }
  26%, 37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.34; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.22) rotate(-6deg); animation-timing-function: ease-in-out; }
  80% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.94) rotate(3deg); animation-timing-function: ease-in-out; }
  87% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.03) rotate(-1deg); animation-timing-function: ease-in-out; }
  93%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-battery-charging-perk {
  0%, 3% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(1.4px) rotate(2deg); animation-timing-function: ease-in-out; }
  37% { transform: translateY(1.4px) rotate(2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translateY(.4px) rotate(1deg); animation-timing-function: ease-out; }
  50% { transform: translateY(.9px) rotate(1.2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-.5px); animation-timing-function: ease-out; }
  63% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translateY(-2.4px) rotate(-2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { transform: translateY(.5px); animation-timing-function: ease-out; }
  84% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  91%, 100% { transform: none; }
}
@keyframes la-battery-charging-spark {
  0%, 37% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: scaleY(1.7); animation-timing-function: ease-in-out; }
  44%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: scaleY(1.5); animation-timing-function: ease-in-out; }
  57%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scaleY(1.7); animation-timing-function: ease-in-out; }
  71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-charging .la-battery-charging__cell, .la-battery-charging .la-battery-charging__nub, .la-battery-charging .la-battery-charging__bolt { animation: none !important; } }
`

export function BatteryChargingIcon({ size = 24, animate, className, ...props }: BatteryChargingIconProps) {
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
      className={`la-battery-charging${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-charging__cell">
        <path className="la-battery-charging__bolt" pathLength={1} d="m11 7-3 5h4l-3 5" />
        <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" />
        <path className="la-battery-charging__nub" d="M22 14v-4" />
        <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
      </g>
    </svg>
  )
}

export default BatteryChargingIcon
