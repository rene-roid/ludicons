import type { SVGProps } from 'react'

export interface CarFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lowrider: hydraulics kick one front corner of the car up off its wheel, then the other, each headlight flaring as its
// own side jumps; then the car sinks back level. The wheels stay on the road.
const css = `
.la-car-front__left-up { transform-box: view-box; transform-origin: 19px 19px; }
.la-car-front__right-up { transform-box: view-box; transform-origin: 5px 19px; }
.la-car-front__lamp-l, .la-car-front__lamp-r { transform-box: fill-box; transform-origin: center; }
.la-car-front:hover .la-car-front__left-up, .la-car-front.la-on .la-car-front__left-up { animation: la-car-front-left-up 1.1s both; }
.la-car-front:hover .la-car-front__right-up, .la-car-front.la-on .la-car-front__right-up { animation: la-car-front-right-up 1.1s both; }
.la-car-front:hover .la-car-front__lamp-l, .la-car-front.la-on .la-car-front__lamp-l { animation: la-car-front-flare-l 1.1s both; }
.la-car-front:hover .la-car-front__lamp-r, .la-car-front.la-on .la-car-front__lamp-r { animation: la-car-front-flare-r 1.1s both; }
@keyframes la-car-front-left-up {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  17%, 28% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-car-front-right-up {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  55%, 66% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-car-front-flare-l {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  14%, 29% { transform: scale(2.2); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-car-front-flare-r {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  52%, 67% { transform: scale(2.2); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-car-front .la-car-front__left-up, .la-car-front .la-car-front__right-up, .la-car-front .la-car-front__lamp-l, .la-car-front .la-car-front__lamp-r { animation: none !important; } }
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
      <path d="M5 18v2" />
      <path d="M19 18v2" />
      <g className="la-car-front__left-up">
        <g className="la-car-front__right-up">
          <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
          <path className="la-car-front__lamp-l" d="M7 14h.01" />
          <path className="la-car-front__lamp-r" d="M17 14h.01" />
          <rect width="18" height="8" x="3" y="10" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default CarFrontIcon
