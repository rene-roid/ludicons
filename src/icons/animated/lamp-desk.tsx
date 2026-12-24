import { type SVGProps, useId } from 'react'

export interface LampDeskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the shade fills with light from its opening back and a solid beam pours out of it; it stays on for
// a beat, then the light is drawn back up into the shade and the shade empties.
const css = `
.la-lamp-desk .la-lamp-desk__fx-ink, .la-lamp-desk .la-lamp-desk__fx-beam { opacity: 0; }
.la-lamp-desk:hover .la-lamp-desk__fx-ink, .la-lamp-desk.la-on .la-lamp-desk__fx-ink { animation: la-lamp-desk-ink 1s both; }
.la-lamp-desk:hover .la-lamp-desk__fx-beam, .la-lamp-desk.la-on .la-lamp-desk__fx-beam { animation: la-lamp-desk-beam 1s both; }
.la-lamp-desk:hover .la-lamp-desk__edge, .la-lamp-desk.la-on .la-lamp-desk__edge { animation: la-lamp-desk-edge 1s both; }
@keyframes la-lamp-desk-ink {
  0% { opacity: 1; transform: translate(10px, 10px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translate(10px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translate(10px, 10px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translate(10px, 10px); }
}
@keyframes la-lamp-desk-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; }
}
@keyframes la-lamp-desk-edge {
  0%, 17% { transform: translate(-9.5px, -9.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  48%, 58% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { transform: translate(-9.5px, -9.5px); animation-timing-function: steps(1, end); }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-desk .la-lamp-desk__fx-ink, .la-lamp-desk .la-lamp-desk__fx-beam, .la-lamp-desk .la-lamp-desk__edge { animation: none !important; } }
`

export function LampDeskIcon({ size = 24, animate, className, ...props }: LampDeskIconProps) {
  const id = `la-lamp-desk-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-lamp-desk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shade`}>
          <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z" />
        </clipPath>
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path className="la-lamp-desk__edge" fill="#fff" stroke="none" d="M46 -12v14L0 48h-20V-12z" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shade)`}>
        <path className="la-lamp-desk__fx-ink" fill="currentColor" stroke="none" d="M22 1v5L12 16H7V1z" />
      </g>
      <path className="la-lamp-desk__fx-beam" fill="currentColor" stroke="none" mask={`url(#${id}-lit)`} d="M22.6 10.6 23.5 22.3a.7.7 0 0 1-.7.7H12.9a.7.7 0 0 1-.7-.8L14 18.4a1 1 0 0 1 .3-.5l7.1-7.1a.7.7 0 0 1 1.2-.2z" />
      <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z" />
      <path d="m14.207 4.793-3.414 3.414" />
      <path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18" />
    </svg>
  )
}

export default LampDeskIcon
