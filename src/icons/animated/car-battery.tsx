import { useId, type SVGProps } from 'react'

export interface CarBatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: a solid level climbs the case in three steps until the battery is full, with the plus and minus knocked
// out of it in white, holds, and drains away again.
const css = `
.la-car-battery__fx-level { transform-box: view-box; transform-origin: 12px 18px; }
.la-car-battery__fx-level { opacity: 0; }
.la-car-battery:hover .la-car-battery__fx-level, .la-car-battery.la-on .la-car-battery__fx-level { animation: la-car-battery-charge 1.1s both, la-car-battery-on 1.1s steps(1, end) both; }
@keyframes la-car-battery-on {
  0% { opacity: 0; }
  3%, 97% { opacity: 1; }
  98%, 100% { opacity: 0; }
}
@keyframes la-car-battery-charge {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { transform: scaleY(.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51%, 64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  97%, 100% { transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-car-battery .la-car-battery__fx-level { animation: none !important; } }
`

export function CarBatteryIcon({ size = 24, animate, className, ...props }: CarBatteryIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const symbolsId = `la-car-battery-symbols-${uid}`
  const levelId = `la-car-battery-level-${uid}`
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
      className={`la-car-battery${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the level is cut by the symbols, and the symbols by the level, so they swap ink where they meet */}
        <mask id={symbolsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M14 13h4M16 15v-4M6 13h4" />
        </mask>
        <mask id={levelId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-car-battery__fx-level" x="2" y="8" width="20" height="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M18 5v2" />
      <path d="M6 5v2" />
      <rect x="2" y="7" width="20" height="12" rx="2" />
      <g mask={`url(#${levelId})`}>
        <path d="M14 13h4" />
        <path d="M16 15v-4" />
        <path d="M6 13h4" />
      </g>
      <g mask={`url(#${symbolsId})`}>
        <rect className="la-car-battery__fx-level" x="2" y="8" width="20" height="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CarBatteryIcon
