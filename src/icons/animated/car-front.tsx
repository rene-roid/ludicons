import type { SVGProps } from 'react'

export interface CarFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked with the key fob: parked, it has its mirrors folded in; beep, beep, the mirrors flick out and the whole
// front flashes twice, solid round two big white headlights. Then it stands there as before, ready to go.
const css = `
.la-car-front__fx-cab, .la-car-front__fx-left, .la-car-front__fx-right, .la-car-front__fx-flash { opacity: 0; }
.la-car-front__fx-left, .la-car-front__fx-right { transform-box: view-box; }
.la-car-front__fx-left { transform-origin: 5px 10px; }
.la-car-front__fx-right { transform-origin: 19px 10px; }
.la-car-front:hover .la-car-front__cab, .la-car-front.la-on .la-car-front__cab { animation: la-car-front-swap 1.15s steps(1, end) both; }
.la-car-front:hover .la-car-front__fx-cab, .la-car-front.la-on .la-car-front__fx-cab { animation: la-car-front-stand 1.15s steps(1, end) both; }
.la-car-front:hover .la-car-front__fx-left, .la-car-front.la-on .la-car-front__fx-left { animation: la-car-front-left 1.15s both; }
.la-car-front:hover .la-car-front__fx-right, .la-car-front.la-on .la-car-front__fx-right { animation: la-car-front-right 1.15s both; }
.la-car-front:hover .la-car-front__fx-flash, .la-car-front.la-on .la-car-front__fx-flash { animation: la-car-front-flash 1.15s steps(1, end) both; }
@keyframes la-car-front-swap {
0% { opacity: 0; }
50%, 100% { opacity: 1; }
}
@keyframes la-car-front-stand {
0% { opacity: 1; }
50%, 100% { opacity: 0; }
}
@keyframes la-car-front-left {
0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
18%, 32% { opacity: 1; transform: rotate(-45deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
42%, 49.9% { opacity: 1; transform: none; }
50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-car-front-right {
0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
18%, 32% { opacity: 1; transform: rotate(45deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
42%, 49.9% { opacity: 1; transform: none; }
50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-car-front-flash {
0% { opacity: 0; }
32% { opacity: 1; }
46% { opacity: 0; }
58% { opacity: 1; }
82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-car-front .la-car-front__cab, .la-car-front .la-car-front__fx-cab, .la-car-front .la-car-front__fx-left, .la-car-front .la-car-front__fx-right, .la-car-front .la-car-front__fx-flash { animation: none !important; } }
`

export function CarFrontIcon({ size = 24, animate, className, ...props }: CarFrontIconProps) {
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
      className={`la-car-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-car-front__cab" d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
      <path className="la-car-front__fx-cab" d="m19 10-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10" />
      <path className="la-car-front__fx-left" d="M5 10 3 8" />
      <path className="la-car-front__fx-right" d="m19 10 2-2" />
      <path d="M7 14h.01" />
      <path d="M17 14h.01" />
      <rect width="18" height="8" x="3" y="10" rx="2" />
      <path className="la-car-front__fx-flash" fillRule="evenodd" d="M5 10h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM9.4 14a2.4 2.4 0 1 0-4.8 0 2.4 2.4 0 0 0 4.8 0zM19.4 14a2.4 2.4 0 1 0-4.8 0 2.4 2.4 0 0 0 4.8 0z" fill="currentColor" stroke="none" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default CarFrontIcon
