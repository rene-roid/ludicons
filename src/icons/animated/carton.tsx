import { type SVGProps, useId } from 'react'

export interface CartonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled up: the drink rises in the front of the carton with a wave running along its surface, stands there for a moment and
// goes down again.
const css = `
.la-carton .la-carton__fx-drink { opacity: 0; }
.la-carton:hover .la-carton__fx-drink, .la-carton.la-on .la-carton__fx-drink { animation: la-carton-drink 1s both; }
@keyframes la-carton-drink {
  0% { opacity: 0; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42% { opacity: 1; transform: translate(-5px, 0px); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(-7px, 0px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95% { opacity: 1; transform: translate(-8px, 12px); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: translate(-8px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-carton .la-carton__fx-drink { animation: none !important; } }
`

export function CartonIcon({ size = 24, animate, className, ...props }: CartonIconProps) {
  const id = `la-carton-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-carton${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-front`}>
          <path d="M5 10h8v12H7a2 2 0 0 1-2-2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-front)`}>
        <path className="la-carton__fx-drink" fill="currentColor" stroke="none" d="M-7 12.6q2-1.8 4 0t4 0 4 0 4 0 4 0 4 0 4 0V24H-7z" />
      </g>
      <path d="M13 22V10a2 2 0 0 1 .539-1.367L16 6H8L5.539 8.633A2 2 0 0 0 5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      <path d="M5 10h8" />
    </svg>
  )
}

export default CartonIcon
