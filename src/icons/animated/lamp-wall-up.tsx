import { type SVGProps, useId } from 'react'

export interface LampWallUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the shade fills with light from its opening up and a solid beam pours out of it; it stays on for a
// beat, then the light is drawn back up into the shade and the shade empties.
const css = `
.la-lamp-wall-up .la-lamp-wall-up__fx-ink, .la-lamp-wall-up .la-lamp-wall-up__fx-beam { opacity: 0; }
.la-lamp-wall-up:hover .la-lamp-wall-up__fx-ink, .la-lamp-wall-up.la-on .la-lamp-wall-up__fx-ink { animation: la-lamp-wall-up-ink 1s both; }
.la-lamp-wall-up:hover .la-lamp-wall-up__fx-beam, .la-lamp-wall-up.la-on .la-lamp-wall-up__fx-beam { animation: la-lamp-wall-up-beam 1s both; }
@keyframes la-lamp-wall-up-ink {
  0% { opacity: 1; transform: translateY(9px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-lamp-wall-up-beam {
  0% { opacity: 1; transform: translateY(-11px); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  48%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-wall-up .la-lamp-wall-up__fx-ink, .la-lamp-wall-up .la-lamp-wall-up__fx-beam { animation: none !important; } }
`

export function LampWallUpIcon({ size = 24, animate, className, ...props }: LampWallUpIconProps) {
  const id = `la-lamp-wall-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-lamp-wall-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shade`}>
          <path d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z" />
        </clipPath>
        <clipPath id={`${id}-beam`}>
          <path d="M8.6 13.4h10.8l3.4 8.5a.7.7 0 0 1-.6 1H5.8a.7.7 0 0 1-.6-1z" />
        </clipPath>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" fill="#000" stroke="#000" strokeWidth={4.6} />
          <path d="M8 18h4a2 2 0 0 0 2-2v-5" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shade)`}>
        <rect className="la-lamp-wall-up__fx-ink" x="7" y="3" width="14" height="9" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-front)`}>
        <g clipPath={`url(#${id}-beam)`}>
          <rect className="la-lamp-wall-up__fx-beam" x="0" y="13.4" width="24" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z" />
      <path d="M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
      <path d="M8 18h4a2 2 0 0 0 2-2v-5" />
    </svg>
  )
}

export default LampWallUpIcon
