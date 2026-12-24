import { type SVGProps, useId } from 'react'

export interface SpotlightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the beam opens out of the lamp and lights the corner of the stage solid; after a beat it draws back
// into the lamp and leaves the three rays.
const css = `
.la-spotlight .la-spotlight__reach { transform-box: view-box; transform-origin: 14px 14.5px; }
.la-spotlight .la-spotlight__fx-beam { opacity: 0; }
.la-spotlight:hover .la-spotlight__fx-beam, .la-spotlight.la-on .la-spotlight__fx-beam { animation: la-spotlight-fx-beam 0.95s both; }
.la-spotlight:hover .la-spotlight__reach, .la-spotlight.la-on .la-spotlight__reach { animation: la-spotlight-reach 0.95s both; }
@keyframes la-spotlight-fx-beam {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.32%, 100% { opacity: 0; }
}
@keyframes la-spotlight-reach {
  0% { transform: scale(.1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34.74%, 56.84% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { transform: scale(.1); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-spotlight .la-spotlight__fx-beam, .la-spotlight .la-spotlight__reach { animation: none !important; } }
`

export function SpotlightIcon({ size = 24, animate, className, ...props }: SpotlightIconProps) {
  const id = `la-spotlight-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-spotlight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-reach`}>
          <circle className="la-spotlight__reach" cx="14" cy="14.5" r="13" />
        </clipPath>
      </defs>
      <path d="M15.295 19.562 16 22" />
      <path d="m17 16 3.758 2.098" />
      <path d="m19 12.5 3.026-.598" />
      <path d="M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z" />
      <path d="M8 9V2" />
      <g clipPath={`url(#${id}-reach)`}>
        <path className="la-spotlight__fx-beam" fill="currentColor" d="M18.6 12.1 22.6 11A13 13 0 0 1 16 22.6l-1.5-3.5z" />
      </g>
    </svg>
  )
}

export default SpotlightIcon
