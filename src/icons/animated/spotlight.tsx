import { type SVGProps, useId } from 'react'

export interface SpotlightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Showtime: the spotlight flickers, throws its beam on the stage, and a star leaps up into the light, twirls and
// takes it all in; then it drops out of sight and the light goes off.
const css = `
.la-spotlight .la-spotlight__fx-beam, .la-spotlight .la-spotlight__fx-star { opacity: 0; }
.la-spotlight .la-spotlight__fx-star { transform-box: view-box; transform-origin: 0 0; }
.la-spotlight:hover .la-spotlight__rays, .la-spotlight.la-on .la-spotlight__rays { animation: la-spotlight-rays 1.2s both; }
.la-spotlight:hover .la-spotlight__fx-beam, .la-spotlight.la-on .la-spotlight__fx-beam { animation: la-spotlight-prop-beam 1.2s both; }
.la-spotlight:hover .la-spotlight__fx-star, .la-spotlight.la-on .la-spotlight__fx-star { animation: la-spotlight-prop-star 1.2s both; }
@keyframes la-spotlight-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.17% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; animation-timing-function: steps(1, end); }
  90.83% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-spotlight-prop-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  8.33% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-spotlight-prop-star {
  0% { opacity: 0; transform: translate(19.1px, 27px) rotate(-50deg); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: translate(19.1px, 27px) rotate(-50deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: translate(19.1px, 17px) rotate(0deg); animation-timing-function: linear; }
  41.67% { opacity: 1; transform: translate(19.1px, 17px) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { opacity: 1; transform: translate(19.1px, 17px) rotate(144deg); animation-timing-function: linear; }
  75% { opacity: 1; transform: translate(19.1px, 17px) rotate(144deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.33% { opacity: 1; transform: translate(19.1px, 27px) rotate(180deg); animation-timing-function: steps(1, end); }
  88.42%, 100% { opacity: 0; transform: translate(19.1px, 27px) rotate(180deg); }
}
@media (prefers-reduced-motion: reduce) { .la-spotlight .la-spotlight__rays, .la-spotlight .la-spotlight__fx-beam, .la-spotlight .la-spotlight__fx-star { animation: none !important; } }
`

export function SpotlightIcon({ size = 24, animate, className, ...props }: SpotlightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const beamId = `la-spotlight-beam-${uid}`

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
        <mask id={beamId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-spotlight__fx-star" fill="black" stroke="black" strokeWidth={.8} strokeLinejoin="round" d="M0 -3.3L0.85 -1.17L3.14 -1.02L1.38 0.45L1.94 2.67L0 1.45L-1.94 2.67L-1.38 0.45L-3.14 -1.02L-0.85 -1.17z" />
        </mask>
      </defs>
      <g className="la-spotlight__rays">
        <path d="M15.295 19.562 16 22" />
        <path d="m17 16 3.758 2.098" />
        <path d="m19 12.5 3.026-.598" />
      </g>
      <path d="M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z" />
      <path d="M8 9V2" />
      <g mask={`url(#${beamId})`}>
        <path className="la-spotlight__fx-beam" fill="currentColor" strokeWidth={1} d="M17.9 11.2 23 9.6C23.8 16.8 21.6 21.8 15.4 23.2l-1.2-4.4z" />
      </g>
    </svg>
  )
}

export default SpotlightIcon
