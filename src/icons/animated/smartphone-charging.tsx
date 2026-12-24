import { type SVGProps, useId } from 'react'

export interface SmartphoneChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the charge rises up the screen like water, the bolt turning white where it is under it, until the
// phone is full to the top; it holds for a beat and sinks away again.
const css = `
.la-smartphone-charging .la-smartphone-charging__fx-charge { opacity: 0; }
.la-smartphone-charging:hover .la-smartphone-charging__level, .la-smartphone-charging.la-on .la-smartphone-charging__level { animation: la-smartphone-charging-level 1.05s both; }
.la-smartphone-charging:hover .la-smartphone-charging__fx-charge, .la-smartphone-charging.la-on .la-smartphone-charging__fx-charge { animation: la-smartphone-charging-fx-charge 1.05s both; }
@keyframes la-smartphone-charging-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .4, 1); }
  45.71%, 59.05% { transform: translate(-6px, -22px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95.24% { transform: translate(-12px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-charging-fx-charge {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-charging .la-smartphone-charging__level, .la-smartphone-charging .la-smartphone-charging__fx-charge { animation: none !important; } }
`

export function SmartphoneChargingIcon({ size = 24, animate, className, ...props }: SmartphoneChargingIconProps) {
  const id = `la-smartphone-charging-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-smartphone-charging${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}>
          <rect x="6" y="2" width="12" height="20" rx="2" />
        </clipPath>
        <mask id={`${id}-bolt`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M12.667 8 10 12h4l-2.667 4" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-smartphone-charging__level" fill="#000" stroke="none" d="M-6 23q1.5-1.5 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0v24H-6z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="M12.667 8 10 12h4l-2.667 4" />
      </g>
      <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
      <g mask={`url(#${id}-bolt)`}>
        <g clipPath={`url(#${id}-screen)`}>
          <g className="la-smartphone-charging__fx-charge">
            <path className="la-smartphone-charging__fx-charge-water la-smartphone-charging__level" fill="currentColor" stroke="none" d="M-6 23q1.5-1.5 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0v24H-6z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default SmartphoneChargingIcon
