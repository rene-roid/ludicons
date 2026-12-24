import { useId, type SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the charge flows in from the left behind the bolt, which shows white where it is covered, until the battery is full
// and its terminal lights up, and flows on out to the right.
const css = `
.la-battery-charging .la-battery-charging__fx-charge { opacity: 0; }
.la-battery-charging .la-battery-charging__terminal { transform-box: fill-box; transform-origin: center; }
.la-battery-charging:hover .la-battery-charging__fx-charge, .la-battery-charging.la-on .la-battery-charging__fx-charge { animation: la-battery-charging-charge 1.05s both; }
.la-battery-charging:hover .la-battery-charging__terminal, .la-battery-charging.la-on .la-battery-charging__terminal { animation: la-battery-charging-terminal 1.05s both; }
@keyframes la-battery-charging-charge {
  0% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  44%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92% { opacity: 1; transform: translateX(16.5px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateX(16.5px); }
}
@keyframes la-battery-charging-terminal {
  0%, 38% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 72% { transform: scaleY(1.7); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-charging .la-battery-charging__fx-charge, .la-battery-charging .la-battery-charging__terminal { animation: none !important; } }
`

export function BatteryChargingIcon({ size = 24, animate, className, ...props }: BatteryChargingIconProps) {
  const id = `la-battery-charging-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-battery-charging${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cell`}>
          <rect x="2.4" y="6.4" width="15.2" height="11.2" rx="1.6" fill="#fff" stroke="none" />
        </clipPath>
        <mask id={`${id}-sign`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="m11 7-3 5h4l-3 5" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-cell)`}>
            <path className="la-battery-charging__fx-charge" fill="#000" stroke="none" d="M2 6h16v12H2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="m11 7-3 5h4l-3 5" />
      </g>
      <g clipPath={`url(#${id}-cell)`}>
        <g mask={`url(#${id}-sign)`}>
          <path className="la-battery-charging__fx-charge" fill="currentColor" stroke="none" d="M2 6h16v12H2z" />
        </g>
      </g>
      <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" />
      <path className="la-battery-charging__terminal" d="M22 14v-4" />
      <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
    </svg>
  )
}

export default BatteryChargingIcon
