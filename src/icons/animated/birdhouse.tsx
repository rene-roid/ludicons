import type { SVGProps } from 'react'

export interface BirdhouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A birdhouse on a springy pole: it is knocked, leans hard over (the pole bends a little at its base, the box tips on
// top of it), springs back past upright once and glides to rest like an inverted pendulum. The roof lags a beat behind the
// walls (follow-through); it turns about the floor centre, so the wall tops slide along its eaves and never detach.
const css = `
.la-birdhouse .la-birdhouse__pole { transform-box: view-box; transform-origin: 12px 22px; }
.la-birdhouse .la-birdhouse__box, .la-birdhouse .la-birdhouse__roof { transform-box: view-box; transform-origin: 12px 18px; }
.la-birdhouse:hover .la-birdhouse__pole, .la-birdhouse.la-on .la-birdhouse__pole { animation: la-birdhouse-bend 1.1s both; }
.la-birdhouse:hover .la-birdhouse__box, .la-birdhouse.la-on .la-birdhouse__box { animation: la-birdhouse-tip 1.1s both; }
.la-birdhouse:hover .la-birdhouse__roof, .la-birdhouse.la-on .la-birdhouse__roof { animation: la-birdhouse-lag 1.1s both; }
@keyframes la-birdhouse-bend {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-.8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 28% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-birdhouse-tip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-1.8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 28% { transform: rotate(5.9deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-4.6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-birdhouse-lag {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6% { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  13% { transform: rotate(-3.7deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(2.7deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(-.5deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(3.3deg); animation-timing-function: ease-in-out; }
  51% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-birdhouse .la-birdhouse__pole, .la-birdhouse .la-birdhouse__box, .la-birdhouse .la-birdhouse__roof { animation: none !important; } }
`

export function BirdhouseIcon({ size = 24, animate, className, ...props }: BirdhouseIconProps) {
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
      className={`la-birdhouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-birdhouse__pole">
        <path d="M12 18v4" />
        <g className="la-birdhouse__box">
          <path d="m17 18 1.956-11.468" />
          <path d="M4 18h16" />
          <path d="M7 18 5.044 6.532" />
          <circle cx="12" cy="10" r="2" />
          <path className="la-birdhouse__roof" d="m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8" />
        </g>
      </g>
    </svg>
  )
}

export default BirdhouseIcon
