import type { SVGProps } from 'react'

export interface CarBatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sparking: the battery sinks a little as if bracing, then a spark arcs across between its two posts and
// crackles (its zigzag jumps between two shapes) while the battery is jolted up off the floor; it drops back,
// and a second, longer crackle jolts it again before the spark dies and it settles.
const css = `
.la-car-battery__box { transform-box: view-box; transform-origin: 12px 19px; }
.la-car-battery__fx-arc-a, .la-car-battery__fx-arc-b { opacity: 0; }
.la-car-battery:hover .la-car-battery__box, .la-car-battery.la-on .la-car-battery__box { animation: la-car-battery-jolt 1s both; }
.la-car-battery:hover .la-car-battery__fx-arc-a, .la-car-battery.la-on .la-car-battery__fx-arc-a { animation: la-car-battery-arc-a 1s steps(1, end) both; }
.la-car-battery:hover .la-car-battery__fx-arc-b, .la-car-battery.la-on .la-car-battery__fx-arc-b { animation: la-car-battery-arc-b 1s steps(1, end) both; }
@keyframes la-car-battery-jolt {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(.5px) scale(1.02, .97); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translateY(.3px); animation-timing-function: ease-out; }
  44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-.6px); }
  62% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { transform: translateY(.3px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@keyframes la-car-battery-arc-a {
  0%, 16% { opacity: 0; }
  17% { opacity: 1; }
  22% { opacity: 0; }
  26% { opacity: 1; }
  31%, 47% { opacity: 0; }
  48% { opacity: 1; }
  53% { opacity: 0; }
  57% { opacity: 1; }
  62% { opacity: 0; }
  65% { opacity: 1; }
  69%, 100% { opacity: 0; }
}
@keyframes la-car-battery-arc-b {
  0%, 22% { opacity: 0; }
  22.01% { opacity: 1; }
  26%, 53% { opacity: 0; }
  53.01% { opacity: 1; }
  57%, 62% { opacity: 0; }
  62.01% { opacity: 1; }
  65%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-car-battery .la-car-battery__box, .la-car-battery .la-car-battery__fx-arc-a, .la-car-battery .la-car-battery__fx-arc-b { animation: none !important; } }
`

export function CarBatteryIcon({ size = 24, animate, className, ...props }: CarBatteryIconProps) {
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
      className={`la-car-battery${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-car-battery__box">
        <path d="M14 13h4" />
        <path d="M16 15v-4" />
        <path d="M18 5v2" />
        <path d="M6 13h4" />
        <path d="M6 5v2" />
        <rect x="2" y="7" width="20" height="12" rx="2" />
        {/* the spark between the posts: two zigzags swapped back and forth so it crackles */}
        <path className="la-car-battery__fx-arc-a" strokeWidth={1.75} d="M6.4 3.3 8.5 1.6l1.7 1.9 2.1-1.9 1.7 1.9 2-1.7 1.6 1.5" />
        <path className="la-car-battery__fx-arc-b" strokeWidth={1.75} d="M6.4 3.3l1.9.3L10 1.6l2 1.9 1.9-1.9 1.9 1.9 1.8-.2" />
      </g>
    </svg>
  )
}

export default CarBatteryIcon
