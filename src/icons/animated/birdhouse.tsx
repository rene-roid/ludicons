import type { SVGProps } from 'react'

export interface BirdhouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A birdhouse on a springy pole: it is knocked, leans hard over (the pole bends a little at its base, the box tips on
// top of it), springs back past upright and wobbles to rest like an inverted pendulum. The roof lags a beat behind the
// walls (follow-through); it turns about the floor centre, so the wall tops slide along its eaves and never detach.
const css = `
.la-birdhouse .la-birdhouse__pole { transform-box: view-box; transform-origin: 12px 22px; }
.la-birdhouse .la-birdhouse__box, .la-birdhouse .la-birdhouse__roof { transform-box: view-box; transform-origin: 12px 18px; }
.la-birdhouse:hover .la-birdhouse__pole, .la-birdhouse.la-on .la-birdhouse__pole { animation: la-birdhouse-bend 1.1s both; }
.la-birdhouse:hover .la-birdhouse__box, .la-birdhouse.la-on .la-birdhouse__box { animation: la-birdhouse-tip 1.1s both; }
.la-birdhouse:hover .la-birdhouse__roof, .la-birdhouse.la-on .la-birdhouse__roof { animation: la-birdhouse-lag 1.1s linear both; }
@keyframes la-birdhouse-bend {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-.8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 28% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  58% { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  71% { transform: rotate(-.6deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(.2deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-birdhouse-tip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-1.8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 28% { transform: rotate(5.9deg); animation-timing-function: ease-in-out; }
  44% { transform: rotate(-4.6deg); animation-timing-function: ease-in-out; }
  58% { transform: rotate(2.8deg); animation-timing-function: ease-in-out; }
  71% { transform: rotate(-1.4deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(.5deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-birdhouse-lag {
  0% { transform: none; }
  2% { transform: rotate(0.20deg); }
  4% { transform: rotate(0.74deg); }
  6% { transform: rotate(1.21deg); }
  8% { transform: rotate(1.13deg); }
  10% { transform: rotate(0.46deg); }
  12% { transform: rotate(-3.68deg); }
  14% { transform: rotate(-3.76deg); }
  16% { transform: rotate(-3.00deg); }
  18% { transform: rotate(-0.14deg); }
  20% { transform: rotate(2.23deg); }
  22% { transform: rotate(2.75deg); }
  24% { transform: rotate(2.34deg); }
  26% { transform: rotate(1.18deg); }
  28% { transform: rotate(-0.21deg); }
  30% { transform: rotate(-0.61deg); }
  32% { transform: rotate(0.45deg); }
  34% { transform: rotate(2.14deg); }
  36% { transform: rotate(3.12deg); }
  38% { transform: rotate(3.33deg); }
  40% { transform: rotate(2.92deg); }
  42% { transform: rotate(1.41deg); }
  44% { transform: rotate(-1.03deg); }
  46% { transform: rotate(-2.56deg); }
  48% { transform: rotate(-3.14deg); }
  50% { transform: rotate(-3.29deg); }
  52% { transform: rotate(-3.14deg); }
  54% { transform: rotate(-2.44deg); }
  56% { transform: rotate(-0.73deg); }
  58% { transform: rotate(1.33deg); }
  60% { transform: rotate(2.42deg); }
  62% { transform: rotate(2.75deg); }
  64% { transform: rotate(2.68deg); }
  66% { transform: rotate(2.23deg); }
  68% { transform: rotate(1.20deg); }
  70% { transform: rotate(-0.27deg); }
  72% { transform: rotate(-1.43deg); }
  74% { transform: rotate(-1.87deg); }
  76% { transform: rotate(-1.81deg); }
  78% { transform: rotate(-1.42deg); }
  80% { transform: rotate(-0.78deg); }
  82% { transform: rotate(-0.01deg); }
  84% { transform: rotate(0.64deg); }
  86% { transform: rotate(0.92deg); }
  88% { transform: rotate(0.70deg); }
  90% { transform: rotate(0.36deg); }
  92% { transform: rotate(0.10deg); }
  94% { transform: rotate(-0.03deg); }
  96% { transform: rotate(-0.05deg); }
  98% { transform: rotate(-0.03deg); }
  100% { transform: none; }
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
