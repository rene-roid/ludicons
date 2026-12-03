import type { SVGProps } from 'react'

export interface BeakerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swirled: held by the rim, the beaker is swung out one way and back like a pendulum, and the liquid inside
// lags behind, sloshing up the opposite wall at each turn before it levels out.
const css = `
.la-beaker__glass { transform-box: view-box; transform-origin: 12px 3px; }
.la-beaker__liquid { transform-box: fill-box; transform-origin: center; }
.la-beaker:hover .la-beaker__glass, .la-beaker.la-on .la-beaker__glass { animation: la-beaker-swirl 1.1s ease-in-out both; }
.la-beaker:hover .la-beaker__liquid, .la-beaker.la-on .la-beaker__liquid { animation: la-beaker-slosh 1.1s ease-in-out both; }
@keyframes la-beaker-swirl {
  0% { transform: none; }
  9% { transform: rotate(-5deg); }
  25% { transform: rotate(15deg); }
  42% { transform: rotate(-12deg); }
  58% { transform: rotate(7deg); }
  72% { transform: rotate(-3deg); }
  85% { transform: rotate(1deg); }
  100% { transform: none; }
}
@keyframes la-beaker-slosh {
  0% { transform: none; }
  9% { transform: rotate(4deg); }
  25% { transform: rotate(-18deg) scaleX(1.05); }
  33% { transform: rotate(-24deg) scaleX(1.06); }
  42% { transform: rotate(6deg); }
  50% { transform: rotate(20deg) scaleX(1.05); }
  58% { transform: rotate(2deg); }
  66% { transform: rotate(-11deg) scaleX(1.02); }
  75% { transform: rotate(-1deg); }
  83% { transform: rotate(5deg); }
  92% { transform: rotate(-1deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-beaker .la-beaker__glass, .la-beaker .la-beaker__liquid { animation: none !important; } }
`

export function BeakerIcon({ size = 24, animate, className, ...props }: BeakerIconProps) {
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
      className={`la-beaker${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beaker__glass">
        <path d="M4.5 3h15" />
        <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
        <path className="la-beaker__liquid" d="M6 14h12" />
      </g>
    </svg>
  )
}

export default BeakerIcon
