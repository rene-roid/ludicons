import type { SVGProps } from 'react'

export interface BatteryExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Battery warning: the battery gives a sick shudder, the exclamation mark jumps up through the gap in its
// top, stretching, slams back down with a squash, and flashes twice like a warning light.
const css = `
.la-battery-exclamation-point__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-exclamation-point__mark { transform-box: view-box; transform-origin: 10px 17px; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__cell, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__cell { animation: la-battery-exclamation-point-shudder 1.1s ease-in-out both; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__mark, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__mark { animation: la-battery-exclamation-point-alert 1.1s both; }
@keyframes la-battery-exclamation-point-shudder {
  0% { transform: none; }
  5% { transform: rotate(-4deg); }
  10% { transform: rotate(4deg); }
  15% { transform: rotate(-3deg); }
  20% { transform: rotate(2deg); }
  25%, 42% { transform: none; }
  46% { transform: translateY(.6px) scale(1.01, .96); }
  54% { transform: translateY(-.2px); }
  62%, 100% { transform: none; }
}
@keyframes la-battery-exclamation-point-alert {
  0%, 24% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  29% { transform: translateY(.6px) scale(1.1, .82); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-3.2px) scale(.9, 1.12); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: scale(1.18, .8); opacity: 1; animation-timing-function: ease-out; }
  54% { transform: scale(.96, 1.05); opacity: 1; animation-timing-function: steps(1, end); }
  60% { transform: none; opacity: .15; animation-timing-function: steps(1, end); }
  67% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  74% { transform: none; opacity: .15; animation-timing-function: steps(1, end); }
  81%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-exclamation-point .la-battery-exclamation-point__cell, .la-battery-exclamation-point .la-battery-exclamation-point__mark { animation: none !important; } }
`

export function BatteryExclamationPointIcon({ size = 24, animate, className, ...props }: BatteryExclamationPointIconProps) {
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
      className={`la-battery-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-exclamation-point__cell">
        <g className="la-battery-exclamation-point__mark">
          <path d="M10 16h.01" />
          <path d="M10 8v4" />
        </g>
        <path d="M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
        <path d="M22 14v-4" />
        <path d="M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      </g>
    </svg>
  )
}

export default BatteryExclamationPointIcon
