import { type SVGProps, useId } from 'react'

export interface LampFloorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the shade fills with light from its opening up and a solid beam pours out of it; it stays on for a
// beat, then the light is drawn back up into the shade and the shade empties.
const css = `
.la-lamp-floor .la-lamp-floor__fx-ink, .la-lamp-floor .la-lamp-floor__fx-beam { opacity: 0; }
.la-lamp-floor:hover .la-lamp-floor__fx-ink, .la-lamp-floor.la-on .la-lamp-floor__fx-ink { animation: la-lamp-floor-ink 1s both; }
.la-lamp-floor:hover .la-lamp-floor__fx-beam, .la-lamp-floor.la-on .la-lamp-floor__fx-beam { animation: la-lamp-floor-beam 1s both; }
@keyframes la-lamp-floor-ink {
  0% { opacity: 1; transform: translateY(9px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-lamp-floor-beam {
  0% { opacity: 1; transform: translateY(-11px); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  48%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-floor .la-lamp-floor__fx-ink, .la-lamp-floor .la-lamp-floor__fx-beam { animation: none !important; } }
`

export function LampFloorIcon({ size = 24, animate, className, ...props }: LampFloorIconProps) {
  const id = `la-lamp-floor-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-lamp-floor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shade`}>
          <path d="M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z" />
        </clipPath>
        <clipPath id={`${id}-beam`}>
          <path d="M7 11.5h10l4.7 10.5a.7.7 0 0 1-.6 1H2.9a.7.7 0 0 1-.6-1z" />
        </clipPath>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M12 10v12M9 22h6" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shade)`}>
        <rect className="la-lamp-floor__fx-ink" x="5" y="1" width="14" height="9" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-front)`}>
        <g clipPath={`url(#${id}-beam)`}>
          <rect className="la-lamp-floor__fx-beam" x="0" y="11.5" width="24" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 10v12" />
      <path d="M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z" />
      <path d="M9 22h6" />
    </svg>
  )
}

export default LampFloorIcon
