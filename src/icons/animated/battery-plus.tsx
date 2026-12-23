import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BatteryPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Topping it up: the plus is pressed three times, and each press adds a third to the charge, which rises solid
// behind it until the battery is full and hops; then the charge settles away again. The plus shows white where the
// charge covers it.
const css = `
.la-battery-plus .la-battery-plus__fx-charge { opacity: 0; }
.la-battery-plus .la-battery-plus__plus { transform-box: view-box; transform-origin: 10px 12px; }
.la-battery-plus:hover .la-battery-plus__cell, .la-battery-plus.la-on .la-battery-plus__cell { animation: la-battery-plus-cell 1250ms both; }
.la-battery-plus:hover .la-battery-plus__plus, .la-battery-plus.la-on .la-battery-plus__plus { animation: la-battery-plus-plus 1250ms both; }
.la-battery-plus:hover .la-battery-plus__fx-charge, .la-battery-plus.la-on .la-battery-plus__fx-charge { animation: la-battery-plus-fx-charge 1250ms both; }
@keyframes la-battery-plus-cell {
  0% { transform: none; animation-timing-function: steps(1, end); }
  51.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4% { transform: translate(0, -2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-battery-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.8% { transform: scale(0.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.4% { transform: none; animation-timing-function: steps(1, end); }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: scale(0.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: none; animation-timing-function: steps(1, end); }
  35.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: scale(0.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-plus-fx-charge {
  0% { opacity: 1; transform: translate(0, 12px); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: translate(0, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.4% { opacity: 1; transform: translate(0, 7.6px); animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; transform: translate(0, 7.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: translate(0, 3.8px); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(0, 3.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6% { opacity: 1; transform: translate(0, 12px); animation-timing-function: steps(1, end); }
  89.68% { opacity: 0; transform: translate(0, 12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-battery-plus .la-battery-plus__cell, .la-battery-plus .la-battery-plus__plus, .la-battery-plus .la-battery-plus__fx-charge { animation: none !important; } }
`

export function BatteryPlusIcon({ size = 24, animate, className, ...props }: BatteryPlusIconProps) {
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
      className={`la-battery-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-battery-plus-cell-${id}`}><rect x="2.4" y="6.4" width="15.2" height="11.2" rx="1.6" fill="#fff" stroke="none" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-battery-plus-sign-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-battery-plus__plus" stroke="#000" d="M10 9v6M7 12h6" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-battery-plus-dry-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><g clipPath={`url(#la-battery-plus-cell-${id})`}><rect className="la-battery-plus__fx-charge" fill="#000" stroke="none" x="2" y="6" width="16" height="12" /></g></mask>
      </defs>
      <g className="la-battery-plus__cell">
        <g mask={`url(#la-battery-plus-dry-${id})`}>
          <g className="la-battery-plus__plus">
            <path d="M10 9v6" />
            <path d="M7 12h6" />
          </g>
        </g>
        <g clipPath={`url(#la-battery-plus-cell-${id})`}><g mask={`url(#la-battery-plus-sign-${id})`}><rect className="la-battery-plus__fx-charge" fill="currentColor" stroke="none" x="2" y="6" width="16" height="12" /></g></g>
        <path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605" />
        <path d="M22 14v-4" />
        <path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
      </g>
    </svg>
  )
}

export default BatteryPlusIcon
