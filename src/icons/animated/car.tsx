import type { SVGProps } from 'react'

export interface CarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speed bump: a hump in the road slides in under the car from the front as it drives; the front wheel rides
// up over it, tipping the car back on its rear wheel, and drops off; then the rear wheel rides over it,
// tipping the car forward on its front wheel, and the bump slides away behind.
const css = `
.la-car__front-up { transform-box: view-box; transform-origin: 7px 17px; }
.la-car__rear-up { transform-box: view-box; transform-origin: 17px 17px; }
.la-car__fx-bump { opacity: 0; transform-box: view-box; }
.la-car:hover .la-car__front-up, .la-car.la-on .la-car__front-up { animation: la-car-front-up 1.1s both; }
.la-car:hover .la-car__rear-up, .la-car.la-on .la-car__rear-up { animation: la-car-rear-up 1.1s both; }
.la-car:hover .la-car__fx-bump, .la-car.la-on .la-car__fx-bump { animation: la-car-bump 1.1s linear both; }
@keyframes la-car-front-up {
  0%, 12.3% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  25.6% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  38.8%, 100% { transform: none; }
}
@keyframes la-car-rear-up {
  0%, 51.2% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  64.5% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  77.7%, 100% { transform: none; }
}
@keyframes la-car-bump {
  0%, 10% { opacity: 0; transform: translateX(21px); }
  13% { opacity: 1; }
  77% { opacity: 1; }
  80%, 100% { opacity: 0; transform: translateX(3px); }
}
@media (prefers-reduced-motion: reduce) { .la-car .la-car__front-up, .la-car .la-car__rear-up, .la-car .la-car__fx-bump { animation: none !important; } }
`

export function CarIcon({ size = 24, animate, className, ...props }: CarIconProps) {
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
      <g className="la-car__rear-up">
        <g className="la-car__front-up">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <path d="M9 17h6" />
          <circle cx="17" cy="17" r="2" />
        </g>
      </g>
      {/* the speed bump, sliding under the car from the front to the back */}
      <path className="la-car__fx-bump" strokeWidth={1.5} d="M-2.2 20.7c.6-1.9 3.8-1.9 4.4 0" />
    </svg>
  )
}

export default CarIcon
