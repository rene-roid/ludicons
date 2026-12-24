import type { SVGProps } from 'react'

export interface BatteryLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running low: the last bar swells into the solid charge that is left, a third of the case, which blinks twice
// as a warning and shrinks back to its bar.
const css = `
.la-battery-low .la-battery-low__fx-one { opacity: 0; transform: scale(.45, .6); transform-box: view-box; }
.la-battery-low .la-battery-low__fx-one { transform-origin: 6px 12px; }
.la-battery-low:hover .la-battery-low__fx-one, .la-battery-low.la-on .la-battery-low__fx-one { animation: la-battery-low-one .95s both; }
.la-battery-low:hover .la-battery-low__charge, .la-battery-low.la-on .la-battery-low__charge { animation: la-battery-low-blink .95s both; }
@keyframes la-battery-low-one {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.84%, 71.58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  93.79%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@keyframes la-battery-low-blink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25.26% { opacity: 0; animation-timing-function: steps(1, end); }
  36.84% { opacity: 1; animation-timing-function: steps(1, end); }
  49.47% { opacity: 0; animation-timing-function: steps(1, end); }
  61.05%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-low .la-battery-low__fx-one, .la-battery-low .la-battery-low__charge { animation: none !important; } }
`

export function BatteryLowIcon({ size = 24, animate, className, ...props }: BatteryLowIconProps) {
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
      className={`la-battery-low${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 14v-4" />
      <g className="la-battery-low__charge">
        <path d="M6 14v-4" />
        <path className="la-battery-low__fx-one" fill="currentColor" stroke="none" d="M3 7h5v10H3z" />
      </g>
      <rect x="2" y="6" width="16" height="12" rx="2" />
    </svg>
  )
}

export default BatteryLowIcon
