import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BatteryExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Battery warning: the whole battery flashes like an alarm light, solid and back, twice, the exclamation mark
// jumping up to attention in white with each flash; the third time it stays lit a moment before it is switched off.
const css = `
.la-battery-exclamation-point .la-battery-exclamation-point__fx-light { opacity: 0; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__mark, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__mark { animation: la-battery-exclamation-point-mark 1200ms both; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__fx-light, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__fx-light { animation: la-battery-exclamation-point-fx-light 1200ms both; }
@keyframes la-battery-exclamation-point-mark {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: translate(0, -1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { transform: none; animation-timing-function: steps(1, end); }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { transform: translate(0, -1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.17% { transform: none; animation-timing-function: steps(1, end); }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { transform: translate(0, -1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.17% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-battery-exclamation-point-fx-light {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  17.5% { opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-exclamation-point .la-battery-exclamation-point__mark, .la-battery-exclamation-point .la-battery-exclamation-point__fx-light { animation: none !important; } }
`

export function BatteryExclamationPointIcon({ size = 24, animate, className, ...props }: BatteryExclamationPointIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      <defs>
        <clipPath id={`la-battery-exclamation-point-cell-${id}`}><rect x="2.4" y="6.4" width="15.2" height="11.2" rx="1.6" fill="#fff" stroke="none" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-battery-exclamation-point-sign-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-battery-exclamation-point__mark" stroke="#000" d="M10 16h.01M10 8v4" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-battery-exclamation-point-dark-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><g clipPath={`url(#la-battery-exclamation-point-cell-${id})`}><rect className="la-battery-exclamation-point__fx-light" fill="#000" stroke="none" x="2" y="6" width="16" height="12" /></g></mask>
      </defs>
      <g mask={`url(#la-battery-exclamation-point-dark-${id})`}>
        <g className="la-battery-exclamation-point__mark">
          <path d="M10 16h.01" />
          <path d="M10 8v4" />
        </g>
      </g>
      <g clipPath={`url(#la-battery-exclamation-point-cell-${id})`}><g mask={`url(#la-battery-exclamation-point-sign-${id})`}><rect className="la-battery-exclamation-point__fx-light" fill="currentColor" stroke="none" x="2" y="6" width="16" height="12" /></g></g>
      <path d="M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
      <path d="M22 14v-4" />
      <path d="M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
    </svg>
  )
}

export default BatteryExclamationPointIcon
