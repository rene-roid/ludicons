import { type SVGProps, useId } from 'react'

export interface LampCeilingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the bulb and the shade fill with light from below and a solid beam pours out round the bulb; it
// stays on for a beat, then the light is drawn back up into the shade and the shade empties.
const css = `
.la-lamp-ceiling .la-lamp-ceiling__fx-ink, .la-lamp-ceiling .la-lamp-ceiling__fx-beam { opacity: 0; }
.la-lamp-ceiling:hover .la-lamp-ceiling__fx-ink, .la-lamp-ceiling.la-on .la-lamp-ceiling__fx-ink { animation: la-lamp-ceiling-ink 1s both; }
.la-lamp-ceiling:hover .la-lamp-ceiling__fx-beam, .la-lamp-ceiling.la-on .la-lamp-ceiling__fx-beam { animation: la-lamp-ceiling-beam 1s both; }
@keyframes la-lamp-ceiling-ink {
  0% { opacity: 1; transform: translateY(15px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-lamp-ceiling-beam {
  0% { opacity: 1; transform: translateY(-11px); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  48%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-ceiling .la-lamp-ceiling__fx-ink, .la-lamp-ceiling .la-lamp-ceiling__fx-beam { animation: none !important; } }
`

export function LampCeilingIcon({ size = 24, animate, className, ...props }: LampCeilingIconProps) {
  const id = `la-lamp-ceiling-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-lamp-ceiling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shade`}>
          <path d="M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606zM14.829 15.998a3 3 0 1 1-5.658 0" />
        </clipPath>
        <clipPath id={`${id}-beam`}>
          <path d="M3.4 18.5h17.2l2.4 4.2a.7.7 0 0 1-.6 1H1.6a.7.7 0 0 1-.6-1z" />
        </clipPath>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle cx="12" cy="17" r="5.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shade)`}>
        <rect className="la-lamp-ceiling__fx-ink" x="2" y="6" width="20" height="15" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-front)`}>
        <g clipPath={`url(#${id}-beam)`}>
          <rect className="la-lamp-ceiling__fx-beam" x="0" y="18.5" width="24" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 2v5" />
      <path d="M14.829 15.998a3 3 0 1 1-5.658 0" />
      <path d="M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z" />
    </svg>
  )
}

export default LampCeilingIcon
