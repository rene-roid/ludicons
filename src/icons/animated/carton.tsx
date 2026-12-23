import type { SVGProps } from 'react'

export interface CartonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pouring milk: the carton rocks back, tips over on its corner and two fat drops of milk fall from its spout, then it is
// set upright again.
const css = `
.la-carton__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-carton__fx-drop-a, .la-carton__fx-drop-b { opacity: 0; }
.la-carton:hover .la-carton__box, .la-carton.la-on .la-carton__box { animation: la-carton-pour 1.2s both; }
.la-carton:hover .la-carton__fx-drop-a, .la-carton.la-on .la-carton__fx-drop-a { animation: la-carton-drip .34s .38s both; }
.la-carton:hover .la-carton__fx-drop-b, .la-carton.la-on .la-carton__fx-drop-b { animation: la-carton-drip .34s .62s both; }
@keyframes la-carton-pour {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  12% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  35% { transform: translate(-1.2px, -.3px) rotate(29deg) scale(.92); animation-timing-function: ease-in-out; }
  64% { transform: translate(-1.2px, -.3px) rotate(32deg) scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-carton-drip {
  0% { opacity: 0; transform: translateY(0); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  5%, 88% { opacity: 1; }
  100% { opacity: 0; transform: translateY(12px); }
}
@media (prefers-reduced-motion: reduce) { .la-carton .la-carton__box, .la-carton .la-carton__fx-drop-a, .la-carton .la-carton__fx-drop-b { animation: none !important; } }
`

export function CartonIcon({ size = 24, animate, className, ...props }: CartonIconProps) {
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
      <g className="la-carton__box">
        <path d="M13 22V10a2 2 0 0 1 .539-1.367L16 6H8L5.539 8.633A2 2 0 0 0 5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        <path d="M5 10h8" />
      </g>
      <path className="la-carton__fx-drop-a" fill="currentColor" stroke="none" d="M21.3 5.6c1 1.5 1.7 2.4 1.7 3.5a1.7 1.7 0 0 1-3.4 0c0-1.1.7-2 1.7-3.5z" />
      <path className="la-carton__fx-drop-b" fill="currentColor" stroke="none" d="M21.3 5.6c1 1.5 1.7 2.4 1.7 3.5a1.7 1.7 0 0 1-3.4 0c0-1.1.7-2 1.7-3.5z" />
    </svg>
  )
}

export default CartonIcon
