import { useId, type SVGProps } from 'react'

export interface SmartphoneChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the charger: the charge rises up the screen like water, the bolt turning white where it is under it, until the
// phone is solid to the top; it hops, fully charged, with a flash of the bolt, and is used up again.
const css = `
.la-smartphone-charging .la-smartphone-charging__fx-charge { opacity: 0; }
.la-smartphone-charging .la-smartphone-charging__bolt { transform-box: view-box; transform-origin: 12px 12px; }
.la-smartphone-charging:hover .la-smartphone-charging__level, .la-smartphone-charging.la-on .la-smartphone-charging__level { animation: la-smartphone-charging-level 1.2s both; }
.la-smartphone-charging:hover .la-smartphone-charging__fx-charge, .la-smartphone-charging.la-on .la-smartphone-charging__fx-charge { animation: la-smartphone-charging-fx-charge 1.2s steps(1, end) both; }
.la-smartphone-charging:hover .la-smartphone-charging__bolt, .la-smartphone-charging.la-on .la-smartphone-charging__bolt { animation: la-smartphone-charging-bolt 1.2s both; }
.la-smartphone-charging:hover .la-smartphone-charging__phone, .la-smartphone-charging.la-on .la-smartphone-charging__phone { animation: la-smartphone-charging-phone 1.2s both; }
@keyframes la-smartphone-charging-level {
  0% { transform: none; animation-timing-function: linear; }
  15% { transform: translate(3px, -6px); animation-timing-function: linear; }
  30% { transform: translate(-2px, -10.5px); animation-timing-function: linear; }
  45% { transform: translate(4px, -16px); animation-timing-function: linear; }
  61.67% { transform: translate(0, -22px); animation-timing-function: steps(1, end); }
  75% { transform: translate(0, -22px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-smartphone-charging-fx-charge {
  0% { opacity: 0; }
  0.08% { opacity: 1; }
  95.42%, 100% { opacity: 0; }
}
@keyframes la-smartphone-charging-bolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { transform: scale(1.5); animation-timing-function: steps(1, end); }
  71.67% { transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.83%, 100% { transform: none; }
}
@keyframes la-smartphone-charging-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-charging .la-smartphone-charging__level, .la-smartphone-charging .la-smartphone-charging__fx-charge, .la-smartphone-charging .la-smartphone-charging__bolt, .la-smartphone-charging .la-smartphone-charging__phone { animation: none !important; } }
`

export function SmartphoneChargingIcon({ size = 24, animate, className, ...props }: SmartphoneChargingIconProps) {
  const id = `la-smartphone-charging-${useId().replace(/\W/g, '')}`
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
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
        </clipPath>
        <mask id={`${id}-bolt`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-smartphone-charging__bolt" stroke="#000" strokeWidth={2} d="M12.667 8 10 12h4l-2.667 4" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-smartphone-charging__level" fill="#000" stroke="none" d="M-6 23q1.5-1.5 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0v24H-6z" />
        </mask>
      </defs>
      <g className="la-smartphone-charging__phone">
        <g mask={`url(#${id}-dry)`}>
          <path d="M12.667 8 10 12h4l-2.667 4" />
        </g>
        <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
        <g className="la-smartphone-charging__fx-charge" mask={`url(#${id}-bolt)`} fill="currentColor" stroke="none">
          <g clipPath={`url(#${id}-screen)`}><path className="la-smartphone-charging__fx-charge-art la-smartphone-charging__level" d="M-6 23q1.5-1.5 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0v24H-6z" /></g>
        </g>
      </g>
    </svg>
  )
}

export default SmartphoneChargingIcon
