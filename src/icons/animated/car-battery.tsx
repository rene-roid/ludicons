import type { SVGProps } from 'react'

export interface CarBatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sparking: a jagged spark crackles across between the two posts and crackles (it jumps between two shapes) while
// the battery buzzes from side to side with the shock; it dies, then a second, longer crackle buzzes it again
// before the spark goes out and the battery settles.
const css = `
.la-car-battery__box { transform-box: view-box; transform-origin: 12px 13px; }
.la-car-battery__fx-arc-a, .la-car-battery__fx-arc-b { opacity: 0; }
.la-car-battery:hover .la-car-battery__box, .la-car-battery.la-on .la-car-battery__box { animation: la-car-battery-jolt 1s both; }
.la-car-battery:hover .la-car-battery__fx-arc-a, .la-car-battery.la-on .la-car-battery__fx-arc-a { animation: la-car-battery-arc-a 1s steps(1, end) both; }
.la-car-battery:hover .la-car-battery__fx-arc-b, .la-car-battery.la-on .la-car-battery__fx-arc-b { animation: la-car-battery-arc-b 1s steps(1, end) both; }
@keyframes la-car-battery-jolt {
  0%, 16% { transform: none; }
  18% { transform: translateX(-.7px); }
  21% { transform: translateX(.7px); }
  24% { transform: translateX(-.6px); }
  27% { transform: translateX(.5px); }
  31%, 47% { transform: none; }
  49% { transform: translateX(.7px); }
  52% { transform: translateX(-.7px); }
  55% { transform: translateX(.7px); }
  58% { transform: translateX(-.6px); }
  61% { transform: translateX(.5px); }
  64% { transform: translateX(-.3px); animation-timing-function: ease-out; }
  70%, 100% { transform: none; }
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
      </g>
      {/* the spark arcing between the posts: two jagged zigzags swapped back and forth so it crackles */}
      <path className="la-car-battery__fx-arc-a" strokeWidth={1.5} d="M6.6 3.5 8.3 1.7l1 1.6 2.4-2.4.8 2.1 2.4-1.2.9 1.3 1.6.5" />
      <path className="la-car-battery__fx-arc-b" strokeWidth={1.5} d="M6.6 3.5l2.2-.7.5-1.8 1.9 1.9 1.6-2 1 1.8 1.9-.9 1.7 2.2" />
    </svg>
  )
}

export default CarBatteryIcon
