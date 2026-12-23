import type { SVGProps } from 'react'

export interface CarTaxiFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taxi! The light on its roof comes on and shines, and a chequerboard band runs across the front, its squares swapping
// places on every blink of the light; for hire. Then the light goes out and it is an ordinary cab again.
const css = `
.la-car-taxi-front { overflow: visible; }
.la-car-taxi-front__fx-checks-a, .la-car-taxi-front__fx-checks-b, .la-car-taxi-front__fx-rays { opacity: 0; }
.la-car-taxi-front__light { transform-box: view-box; transform-origin: 12px 3px; }
.la-car-taxi-front:hover .la-car-taxi-front__light, .la-car-taxi-front.la-on .la-car-taxi-front__light { animation: la-car-taxi-front-glow 1.15s both; }
.la-car-taxi-front:hover .la-car-taxi-front__lamps, .la-car-taxi-front.la-on .la-car-taxi-front__lamps { animation: la-car-taxi-front-lamps 1.15s steps(1, end) both; }
.la-car-taxi-front:hover .la-car-taxi-front__fx-checks-a, .la-car-taxi-front.la-on .la-car-taxi-front__fx-checks-a { animation: la-car-taxi-front-checks-a 1.15s steps(1, end) both; }
.la-car-taxi-front:hover .la-car-taxi-front__fx-checks-b, .la-car-taxi-front.la-on .la-car-taxi-front__fx-checks-b { animation: la-car-taxi-front-checks-b 1.15s steps(1, end) both; }
.la-car-taxi-front:hover .la-car-taxi-front__fx-rays, .la-car-taxi-front.la-on .la-car-taxi-front__fx-rays { animation: la-car-taxi-front-rays 1.15s steps(1, end) both; }
@keyframes la-car-taxi-front-glow {
0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
12%, 80% { transform: scale(1.25, 1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
94%, 100% { transform: none; }
}
@keyframes la-car-taxi-front-lamps {
0% { opacity: 1; }
10% { opacity: 0; }
82%, 100% { opacity: 1; }
}
@keyframes la-car-taxi-front-checks-a {
0% { opacity: 0; }
10% { opacity: 1; }
28% { opacity: 0; }
46% { opacity: 1; }
64%, 100% { opacity: 0; }
}
@keyframes la-car-taxi-front-checks-b {
0% { opacity: 0; }
28% { opacity: 1; }
46% { opacity: 0; }
64% { opacity: 1; }
82%, 100% { opacity: 0; }
}
@keyframes la-car-taxi-front-rays {
0% { opacity: 0; }
10% { opacity: 1; }
22% { opacity: 0; }
28% { opacity: 1; }
40% { opacity: 0; }
46% { opacity: 1; }
58% { opacity: 0; }
64% { opacity: 1; }
82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-car-taxi-front .la-car-taxi-front__light, .la-car-taxi-front .la-car-taxi-front__lamps, .la-car-taxi-front .la-car-taxi-front__fx-checks-a, .la-car-taxi-front .la-car-taxi-front__fx-checks-b, .la-car-taxi-front .la-car-taxi-front__fx-rays { animation: none !important; } }
`

export function CarTaxiFrontIcon({ size = 24, animate, className, ...props }: CarTaxiFrontIconProps) {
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
      className={`la-car-taxi-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-car-taxi-front__light" d="M10 2h4" />
      <path className="la-car-taxi-front__fx-rays" d="M12-2.4v-1.8M6.6-.6 5.2-2M17.4-.6 18.8-2" />
      <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
      <g className="la-car-taxi-front__lamps">
        <path d="M7 14h.01" />
        <path d="M17 14h.01" />
      </g>
      <path className="la-car-taxi-front__fx-checks-a" d="M4 12h2v2h-2zM8 12h2v2h-2zM12 12h2v2h-2zM16 12h2v2h-2zM6 14h2v2h-2zM10 14h2v2h-2zM14 14h2v2h-2zM18 14h2v2h-2z" fill="currentColor" stroke="none" />
      <path className="la-car-taxi-front__fx-checks-b" d="M6 12h2v2h-2zM10 12h2v2h-2zM14 12h2v2h-2zM18 12h2v2h-2zM4 14h2v2h-2zM8 14h2v2h-2zM12 14h2v2h-2zM16 14h2v2h-2z" fill="currentColor" stroke="none" />
      <rect width="18" height="8" x="3" y="10" rx="2" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default CarTaxiFrontIcon
