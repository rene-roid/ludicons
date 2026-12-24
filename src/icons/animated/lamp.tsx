import { type SVGProps, useId } from 'react'

export interface LampIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the shade fills with light from its opening up and a solid beam pours out of it; it stays on for a
// beat, then the light is drawn back up into the shade and the shade empties.
const css = `
.la-lamp .la-lamp__fx-ink, .la-lamp .la-lamp__fx-beam { opacity: 0; }
.la-lamp:hover .la-lamp__fx-ink, .la-lamp.la-on .la-lamp__fx-ink { animation: la-lamp-ink 1s both; }
.la-lamp:hover .la-lamp__fx-beam, .la-lamp.la-on .la-lamp__fx-beam { animation: la-lamp-beam 1s both; }
@keyframes la-lamp-ink {
  0% { opacity: 1; transform: translateY(12px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-lamp-beam {
  0% { opacity: 1; transform: translateY(-11px); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  48%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp .la-lamp__fx-ink, .la-lamp .la-lamp__fx-beam { animation: none !important; } }
`

export function LampIcon({ size = 24, animate, className, ...props }: LampIconProps) {
  const id = `la-lamp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-lamp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shade`}>
          <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
        </clipPath>
        <clipPath id={`${id}-beam`}>
          <path d="M4.6 14.5h14.8l3.4 7.5a.7.7 0 0 1-.6 1H1.8a.7.7 0 0 1-.6-1z" />
        </clipPath>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" fill="#000" stroke="#000" strokeWidth={4.6} />
          <path d="M12 12v6" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shade)`}>
        <rect className="la-lamp__fx-ink" x="3" y="1" width="18" height="12" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-front)`}>
        <g clipPath={`url(#${id}-beam)`}>
          <rect className="la-lamp__fx-beam" x="0" y="14.5" width="24" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 12v6" />
      <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
      <path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
    </svg>
  )
}

export default LampIcon
