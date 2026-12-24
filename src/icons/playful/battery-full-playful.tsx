import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BatteryFullPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fully charged: the charge surges from bar to bar until the whole battery is solid, two happy eyes light up in it
// and it jumps for joy, twice; then the glow runs back and leaves the three bars.
const css = `
.la-battery-full-playful .la-battery-full-playful__fx-charge, .la-battery-full-playful .la-battery-full-playful__fx-face { opacity: 0; }
.la-battery-full-playful .la-battery-full-playful__fx-face { transform-box: view-box; transform-origin: 10px 12px; }
.la-battery-full-playful:hover .la-battery-full-playful__cell, .la-battery-full-playful.la-on .la-battery-full-playful__cell { animation: la-battery-full-playful-cell 1250ms both; }
.la-battery-full-playful:hover .la-battery-full-playful__fx-charge, .la-battery-full-playful.la-on .la-battery-full-playful__fx-charge { animation: la-battery-full-playful-fx-charge 1250ms both; }
.la-battery-full-playful:hover .la-battery-full-playful__fx-face, .la-battery-full-playful.la-on .la-battery-full-playful__fx-face { animation: la-battery-full-playful-fx-face 1250ms both; }
@keyframes la-battery-full-playful-cell {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translate(0, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.8% { transform: translate(0, -2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.8% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-battery-full-playful-fx-charge {
  0% { opacity: 1; transform: translate(-15.6px, 0); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: translate(-15.6px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.2% { opacity: 1; transform: translate(-15.6px, 0); animation-timing-function: steps(1, end); }
  91.28% { opacity: 0; transform: translate(-15.6px, 0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-15.6px, 0); }
}
@keyframes la-battery-full-playful-fx-face {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24.8% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  76% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  76.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-full-playful .la-battery-full-playful__cell, .la-battery-full-playful .la-battery-full-playful__fx-charge, .la-battery-full-playful .la-battery-full-playful__fx-face { animation: none !important; } }
`

export function BatteryFullPlayfulIcon({ size = 24, animate, className, ...props }: BatteryFullPlayfulIconProps) {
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
      className={`la-battery-full-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-battery-full-playful-cell-${id}`}><rect x="2.4" y="6.4" width="15.2" height="11.2" rx="1.6" fill="#fff" stroke="none" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-battery-full-playful-face-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-battery-full-playful__fx-face" stroke="#000" strokeWidth={1.7} d="m4.8 13.3 2.1-2.5 2.1 2.5M11 13.3l2.1-2.5 2.1 2.5" /></mask>
      </defs>
      <g className="la-battery-full-playful__cell">
        <g mask={`url(#la-battery-full-playful-face-${id})`}>
          <path d="M10 10v4" />
          <path d="M14 10v4" />
          <path d="M6 10v4" />
          <g clipPath={`url(#la-battery-full-playful-cell-${id})`}><rect className="la-battery-full-playful__fx-charge" fill="currentColor" stroke="none" x="2" y="6" width="16" height="12" /></g>
        </g>
        <path d="M22 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryFullPlayfulIcon
