import { type SVGProps } from 'react'

export interface ShuttlecockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck: the cork turns solid as it is hit and whips round to lead the way up; the shuttlecock hangs there for a beat,
// turns over the way they do and comes down cork first into its place, the cork clearing again.
const css = `
.la-shuttlecock .la-shuttlecock__bird, .la-shuttlecock .la-shuttlecock__far, .la-shuttlecock .la-shuttlecock__fx-cork { transform-box: view-box; transform-origin: 11.5px 12.5px; }
.la-shuttlecock .la-shuttlecock__fx-cork { transform-origin: 6.8px 17.2px; transform: scale(0); }
.la-shuttlecock:hover .la-shuttlecock__far, .la-shuttlecock.la-on .la-shuttlecock__far { animation: la-shuttlecock-far 1.0s both; }
.la-shuttlecock:hover .la-shuttlecock__bird, .la-shuttlecock.la-on .la-shuttlecock__bird { animation: la-shuttlecock-bird 1.0s both; }
.la-shuttlecock:hover .la-shuttlecock__fx-cork, .la-shuttlecock.la-on .la-shuttlecock__fx-cork { animation: la-shuttlecock-cork 1.0s both; }
@keyframes la-shuttlecock-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26%, 62% { transform: scale(.86); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-shuttlecock-bird {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: rotate(-176deg); animation-timing-function: linear; }
  54% { transform: rotate(-190deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-shuttlecock-cork {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-shuttlecock .la-shuttlecock__far, .la-shuttlecock .la-shuttlecock__bird, .la-shuttlecock .la-shuttlecock__fx-cork { animation: none !important; } }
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
      <g className="la-shuttlecock__far">
        <g className="la-shuttlecock__bird">
          <path className="la-shuttlecock__fx-cork" fill="currentColor" stroke="none" d="m12 18-6-6-2.796 2.796a1 1 0 0 0 6 6z" />
          <path d="m12 18-6-6-2.796 2.796a1 1 0 0 0 6 6z" />
          <path d="m19 10 2.316.772a1 1 0 0 1 .684.949v2.535a1 1 0 0 1-.713.958L12 18" />
          <path d="m3.204 14.796 6 6" />
          <path d="m6 12 2.786-9.287A1 1 0 0 1 9.744 2h2.535a1 1 0 0 1 .949.684L14 5" />
          <path d="m8 14 6-9h4a1 1 0 0 1 1 1v4l-9 6" />
        </g>
      </g>
    </svg>
  )
}

export default ShuttlecockIcon
