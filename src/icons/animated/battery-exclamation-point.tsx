import type { SVGProps } from 'react'

export interface BatteryExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Battery warning: the battery rattles like an alarm going off, then the exclamation mark leaps up through
// the gap in its top, stretching, slams back down with a squash and bounces once more, jolting the battery.
const css = `
.la-battery-exclamation-point__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-exclamation-point__mark { transform-box: view-box; transform-origin: 10px 17px; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__cell, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__cell { animation: la-battery-exclamation-point-shudder 1.1s ease-in-out both; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__mark, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__mark { animation: la-battery-exclamation-point-alert 1.1s both; }
@keyframes la-battery-exclamation-point-shudder {
  0% { transform: none; }
  5% { transform: rotate(-8deg); }
  10% { transform: rotate(8deg); }
  15% { transform: rotate(-7deg); }
  20% { transform: rotate(5deg); }
  25% { transform: rotate(-2deg); }
  30%, 45% { transform: none; }
  49% { transform: translateY(.8px) scale(1.01, .95); }
  56% { transform: translateY(-.3px); }
  62% { transform: translateY(.4px) scale(1, .98); }
  70%, 100% { transform: none; }
}
@keyframes la-battery-exclamation-point-alert {
  0%, 28% { transform: none; animation-timing-function: ease-in-out; }
  33% { transform: translateY(.6px) scale(1.12, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translateY(-4px) scale(.88, 1.14); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { transform: scale(1.22, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-1.9px) scale(.94, 1.06); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { transform: scale(1.1, .88); animation-timing-function: ease-out; }
  70% { transform: translateY(-.4px) scale(.98, 1.02); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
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
