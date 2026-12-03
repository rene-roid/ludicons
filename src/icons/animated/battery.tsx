import type { SVGProps } from 'react'

export interface BatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dead battery: it is shaken hard to squeeze out the last of its charge, a single bar flickers on for a
// moment and dies, and the battery slumps with a sigh.
const css = `
.la-battery__cell { transform-box: view-box; transform-origin: 12px 12px; }
.la-battery__fx-bar { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery:hover .la-battery__cell, .la-battery.la-on .la-battery__cell { animation: la-battery-shake 1.1s ease-in-out both; }
.la-battery:hover .la-battery__fx-bar, .la-battery.la-on .la-battery__fx-bar { animation: la-battery-flicker 1.1s both; }
@keyframes la-battery-shake {
  0% { transform: none; }
  7% { transform: rotate(-9deg); }
  14% { transform: rotate(9deg); }
  21% { transform: rotate(-9deg); }
  28% { transform: rotate(8deg); }
  35% { transform: rotate(-6deg); }
  42% { transform: rotate(3deg); }
  48%, 66% { transform: none; }
  74% { transform: translateY(.9px) scale(1, .93); }
  86% { transform: translateY(-.2px) scale(1, 1.01); }
  100% { transform: none; }
}
@keyframes la-battery-flicker {
  0%, 50% { opacity: 0; transform: scaleY(.5); animation-timing-function: steps(1, end); }
  53% { opacity: 1; transform: scaleY(.5); animation-timing-function: steps(1, end); }
  57% { opacity: 0; transform: scaleY(.5); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.8); animation-timing-function: ease-in; }
  72%, 100% { opacity: 0; transform: scaleY(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-battery .la-battery__cell, .la-battery .la-battery__fx-bar { animation: none !important; } }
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
      <g className="la-battery__cell">
        <path d="M22 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
        {/* the last flicker of charge: only exists while it is shaken */}
        <path className="la-battery__fx-bar" d="M6 14v-4" />
      </g>
    </svg>
  )
}

export default BatteryIcon
