import { type SVGProps, useId } from 'react'

export interface FuelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fill her up: the tank inside the pump fills with fuel, and then it is pumped out in three big gulps that bulge
// their way along the hose, the level dropping with each one, until the last drop hangs off the nozzle and falls.
const css = `
.la-fuel .la-fuel__fx-gulp-1 { opacity: 0; }
.la-fuel .la-fuel__fx-gulp-2 { opacity: 0; }
.la-fuel .la-fuel__fx-gulp-3 { opacity: 0; }
.la-fuel .la-fuel__fx-drop { opacity: 0; transform-box: view-box; transform-origin: 18px 7px; }
.la-fuel .la-fuel__fx-fuel { opacity: 0; }
.la-fuel:hover .la-fuel__fx-fuel, .la-fuel.la-on .la-fuel__fx-fuel { animation: la-fuel-level 1.24s both; }
.la-fuel:hover .la-fuel__fx-gulp-1, .la-fuel.la-on .la-fuel__fx-gulp-1 { animation: la-fuel-g1 1.24s both; }
.la-fuel:hover .la-fuel__fx-gulp-2, .la-fuel.la-on .la-fuel__fx-gulp-2 { animation: la-fuel-g2 1.24s both; }
.la-fuel:hover .la-fuel__fx-gulp-3, .la-fuel.la-on .la-fuel__fx-gulp-3 { animation: la-fuel-g3 1.24s both; }
.la-fuel:hover .la-fuel__fx-drop, .la-fuel.la-on .la-fuel__fx-drop { animation: la-fuel-drip 1.24s both; }
@keyframes la-fuel-level {
  0% { opacity: 0; transform: translate(0, 12px); animation-timing-function: steps(1, end); }
  1.61% { opacity: 1; transform: translate(0, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.58% { opacity: 1; transform: translate(5.5px, 0); animation-timing-function: linear; }
  26.61% { opacity: 1; transform: translate(6.5px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.48% { opacity: 1; transform: translate(9px, 3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.71% { opacity: 1; transform: translate(10px, 3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.58% { opacity: 1; transform: translate(12.5px, 7.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.81% { opacity: 1; transform: translate(13.5px, 7.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.48% { opacity: 1; transform: translate(16px, 12px); animation-timing-function: steps(1, end); }
  60.56% { opacity: 0; transform: translate(16px, 12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 12px); }
}
@keyframes la-fuel-g1 {
  0% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26.61% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  51.61% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  51.69% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; }
}
@keyframes la-fuel-g2 {
  0% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.71% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.71% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  63.79% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; }
}
@keyframes la-fuel-g3 {
  0% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50.81% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.81% { opacity: 1; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  75.89% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.2 60; stroke-dashoffset: -26.5; }
}
@keyframes la-fuel-drip {
  0% { opacity: 0; transform: translateY(-1px) scale(.3); animation-timing-function: steps(1, end); }
  75.81% { opacity: 1; transform: translateY(-1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.68% { opacity: 1; transform: none; animation-timing-function: linear; }
  89.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  97.58% { opacity: 1; transform: translateY(3.6px) scale(.4); animation-timing-function: steps(1, end); }
  97.66% { opacity: 0; transform: translateY(3.6px) scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(3.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-fuel .la-fuel__fx-fuel, .la-fuel .la-fuel__fx-gulp-1, .la-fuel .la-fuel__fx-gulp-2, .la-fuel .la-fuel__fx-gulp-3, .la-fuel .la-fuel__fx-drop { animation: none !important; } }
`

export function FuelIcon({ size = 24, animate, className, ...props }: FuelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tankId = `la-fuel-tank-${uid}`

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
      className={`la-fuel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={tankId}>
          <rect x="3" y="9" width="11" height="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${tankId})`}>
        <path className="la-fuel__fx-fuel" fill="currentColor" stroke="none" d="M-20 11.6q2.75-1.8 5.5 0t5.5 0t5.5 0t5.5 0t5.5 0t5.5 0t5.5 0V26H-20z" />
      </g>
      <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
      <path d="M2 21h13" />
      <path d="M3 9h11" />
      <path className="la-fuel__fx-gulp-1" strokeWidth={4} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path className="la-fuel__fx-gulp-2" strokeWidth={4} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path className="la-fuel__fx-gulp-3" strokeWidth={4} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path className="la-fuel__fx-drop" fill="currentColor" stroke="none" d="M17.6 6.2c1 1.4 2 2.3 2 3.6a2 2 0 0 1-4 0c0-1.3 1-2.2 2-3.6z" />
    </svg>
  )
}

export default FuelIcon
