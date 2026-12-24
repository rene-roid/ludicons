import type { SVGProps } from 'react'

export interface BatteryMediumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half charged: the two bars swell one after the other into one solid charge that stops dead at the middle of
// the case, holds there, and parts into its two bars again.
const css = `
.la-battery-medium .la-battery-medium__fx-one, .la-battery-medium .la-battery-medium__fx-two { opacity: 0; transform: scale(.45, .6); transform-box: view-box; }
.la-battery-medium .la-battery-medium__fx-one { transform-origin: 6px 12px; }
.la-battery-medium .la-battery-medium__fx-two { transform-origin: 10px 12px; }
.la-battery-medium:hover .la-battery-medium__fx-one, .la-battery-medium.la-on .la-battery-medium__fx-one { animation: la-battery-medium-one .85s both; }
.la-battery-medium:hover .la-battery-medium__fx-two, .la-battery-medium.la-on .la-battery-medium__fx-two { animation: la-battery-medium-two .85s both; }
@keyframes la-battery-medium-one {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  2.35% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.82%, 65.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.59% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@keyframes la-battery-medium-two {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.47%, 65.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.59% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@media (prefers-reduced-motion: reduce) { .la-battery-medium .la-battery-medium__fx-one, .la-battery-medium .la-battery-medium__fx-two { animation: none !important; } }
`

export function BatteryMediumIcon({ size = 24, animate, className, ...props }: BatteryMediumIconProps) {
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
      className={`la-battery-medium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 14v-4" />
      <path d="M22 14v-4" />
      <path d="M6 14v-4" />
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path className="la-battery-medium__fx-one" fill="currentColor" stroke="none" d="M3 7h5v10H3z" />
      <path className="la-battery-medium__fx-two" fill="currentColor" stroke="none" d="M8 7h4v10H8z" />
    </svg>
  )
}

export default BatteryMediumIcon
