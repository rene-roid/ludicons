import { type SVGProps, useId } from 'react'

export interface CarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out for a drive: the car settles back a little as it pulls away, the dashes of the road run past under its wheels,
// and it levels out again as it slows down.
const css = `
.la-car .la-car__body { transform-box: view-box; transform-origin: 6px 19px; }
.la-car .la-car__fx-road { opacity: 0; }
.la-car:hover .la-car__body, .la-car.la-on .la-car__body { animation: la-car-body 1.1s both; }
.la-car:hover .la-car__fx-road, .la-car.la-on .la-car__fx-road { animation: la-car-fx-road 1.1s both; }
@keyframes la-car-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.91%, 50.91% { transform: rotate(-3.5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87.27%, 100% { transform: none; }
}
@keyframes la-car-fx-road {
  0% { opacity: 0; transform: translateX(27px); animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: translateX(27px); animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  98.18% { opacity: 1; transform: translateX(-38px); animation-timing-function: steps(1, end); }
  99.09%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-car .la-car__body, .la-car .la-car__fx-road { animation: none !important; } }
`

export function CarIcon({ size = 24, animate, className, ...props }: CarIconProps) {
  const id = `la-car-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-car${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-road`}>
          <path d="M.6 20h22.8v4H.6z" />
        </clipPath>
      </defs>
      <g className="la-car__body">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
      </g>
      <g clipPath={`url(#${id}-road)`}>
        <path className="la-car__fx-road" strokeWidth="1.6" d="M0 22.6h4M8 22.6h4M16 22.6h4M24 22.6h4M32 22.6h4" />
      </g>
    </svg>
  )
}

export default CarIcon
