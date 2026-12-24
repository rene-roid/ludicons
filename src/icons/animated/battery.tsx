import type { SVGProps } from 'react'

export interface BatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power runs through: solid charge fills the case from the left, reaches the terminal, which lights up with it,
// and is drawn out that way until the battery is empty again.
const css = `
.la-battery .la-battery__fx-in, .la-battery .la-battery__fx-out { transform: scale(0); transform-box: view-box; }
.la-battery .la-battery__fx-in { transform-origin: 2px 12px; }
.la-battery .la-battery__fx-out { transform-origin: 18px 12px; }
.la-battery .la-battery__terminal { transform-box: fill-box; transform-origin: center; }
.la-battery:hover .la-battery__fx-in, .la-battery.la-on .la-battery__fx-in { animation: la-battery-fill .95s both; }
.la-battery:hover .la-battery__fx-out, .la-battery.la-on .la-battery__fx-out { animation: la-battery-drain .95s both; }
.la-battery:hover .la-battery__terminal, .la-battery.la-on .la-battery__terminal { animation: la-battery-light .95s both; }
@keyframes la-battery-fill {
  0% { transform: scale(0, 1); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40% { transform: none; animation-timing-function: steps(1, end); }
  52.63%, 100% { transform: scale(0, 1); }
}
@keyframes la-battery-drain {
  0% { transform: scale(0, 1); animation-timing-function: steps(1, end); }
  52.63% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  88.42%, 100% { transform: scale(0, 1); }
}
@keyframes la-battery-light {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  35.79% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.32%, 77.89% { transform: scaleY(1.7); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-battery .la-battery__fx-in, .la-battery .la-battery__fx-out, .la-battery .la-battery__terminal { animation: none !important; } }
`

export function BatteryIcon({ size = 24, animate, className, ...props }: BatteryIconProps) {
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
      className={`la-battery${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path className="la-battery__terminal" d="M22 14v-4" />
      <path className="la-battery__fx-in" fill="currentColor" stroke="none" d="M2 7h16v10H2z" />
      <path className="la-battery__fx-out" fill="currentColor" stroke="none" d="M2 7h16v10H2z" />
    </svg>
  )
}

export default BatteryIcon
