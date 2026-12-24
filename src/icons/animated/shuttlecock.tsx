import type { SVGProps } from 'react'

export interface ShuttlecockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keepy-uppy: the shuttle is flicked up, tips over to fall cork first as shuttles always do, and a racket taps it
// up, and up again, then bats it back.
const css = `
.la-shuttlecock .la-shuttlecock__fx-racket { opacity: 0; transform-box: view-box; transform-origin: 23px 20px; }
.la-shuttlecock .la-shuttlecock__bird { transform-box: view-box; transform-origin: 12.3px 11.7px; }
.la-shuttlecock:hover .la-shuttlecock__bird, .la-shuttlecock.la-on .la-shuttlecock__bird { animation: la-shuttlecock-bird 1.2s both; }
.la-shuttlecock:hover .la-shuttlecock__fx-racket, .la-shuttlecock.la-on .la-shuttlecock__fx-racket { animation: la-shuttlecock-racket 1.2s both; }
@keyframes la-shuttlecock-bird {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5% { transform: translate(-3.8px, -5.7px) rotate(-45deg) scale(0.54); stroke-width: 2.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.83% { transform: translate(-3.8px, -2px) rotate(-45deg) scale(0.54); stroke-width: 2.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { transform: translate(-3.8px, -5.7px) rotate(-45deg) scale(0.54); stroke-width: 2.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5% { transform: translate(-3.8px, -2px) rotate(-45deg) scale(0.54); stroke-width: 2.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { transform: translate(-3.8px, -5.3px) rotate(-45deg) scale(0.6); stroke-width: 2.52; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-shuttlecock-racket {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17% { opacity: 1; transform: translateY(1px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { opacity: 1; transform: translateY(0px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { opacity: 1; transform: translateY(-0.8px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: translateY(1px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { opacity: 1; transform: translateY(0px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.08% { opacity: 1; transform: translateY(-1.6px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { opacity: 1; transform: translateY(1px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(1px) scale(0.2); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-shuttlecock .la-shuttlecock__bird, .la-shuttlecock .la-shuttlecock__fx-racket { animation: none !important; } }
`

export function ShuttlecockIcon({ size = 24, animate, className, ...props }: ShuttlecockIconProps) {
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
      className={`la-shuttlecock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shuttlecock__bird">
        <path d="m12 18-6-6-2.796 2.796a1 1 0 0 0 6 6z" />
        <path d="m19 10 2.316.772a1 1 0 0 1 .684.949v2.535a1 1 0 0 1-.713.958L12 18" />
        <path d="m3.204 14.796 6 6" />
        <path d="m6 12 2.786-9.287A1 1 0 0 1 9.744 2h2.535a1 1 0 0 1 .949.684L14 5" />
        <path d="m8 14 6-9h4a1 1 0 0 1 1 1v4l-9 6" />
      </g>
      <ellipse className="la-shuttlecock__fx-racket" cx="8.5" cy="19.3" rx="6.3" ry="2.5" />
      <path className="la-shuttlecock__fx-racket" strokeWidth={.8} d="M5.6 17.3v4M8.5 17v4.6M11.4 17.3v4" />
      <path className="la-shuttlecock__fx-racket" d="M14.8 19.3H22" />
      <path className="la-shuttlecock__fx-racket" strokeWidth={3.2} d="M19.4 19.3h2.6" />
    </svg>
  )
}

export default ShuttlecockIcon
