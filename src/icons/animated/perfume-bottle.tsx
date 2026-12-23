import type { SVGProps } from 'react'

export interface PerfumeBottleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A spritz: the rubber bulb is squeezed flat, twice, going solid under the thumb each time, and with every squeeze
// a fan of mist bursts out of the nozzle; the last droplets of the second one hang in the air.
const css = `
.la-perfume-bottle { overflow: visible; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-1, .la-perfume-bottle .la-perfume-bottle__fx-mist-2, .la-perfume-bottle .la-perfume-bottle__fx-mist-3, .la-perfume-bottle .la-perfume-bottle__fx-mist-4, .la-perfume-bottle .la-perfume-bottle__fx-mist-5, .la-perfume-bottle .la-perfume-bottle__fx-press { opacity: 0; }
.la-perfume-bottle .la-perfume-bottle__bulb { transform-box: view-box; transform-origin: 19.6px 14.4px; }
.la-perfume-bottle .la-perfume-bottle__dot-1 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__dot-2 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__dot-3 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-1 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-2 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-3 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-4 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle .la-perfume-bottle__fx-mist-5 { transform-box: fill-box; transform-origin: center; }
.la-perfume-bottle:hover .la-perfume-bottle__bulb, .la-perfume-bottle.la-on .la-perfume-bottle__bulb { animation: la-perfume-bottle-bulb 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-press, .la-perfume-bottle.la-on .la-perfume-bottle__fx-press { animation: la-perfume-bottle-press 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__dot-1, .la-perfume-bottle.la-on .la-perfume-bottle__dot-1 { animation: la-perfume-bottle-dot-1 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__dot-2, .la-perfume-bottle.la-on .la-perfume-bottle__dot-2 { animation: la-perfume-bottle-dot-2 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__dot-3, .la-perfume-bottle.la-on .la-perfume-bottle__dot-3 { animation: la-perfume-bottle-dot-3 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-mist-1, .la-perfume-bottle.la-on .la-perfume-bottle__fx-mist-1 { animation: la-perfume-bottle-mist-1 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-mist-2, .la-perfume-bottle.la-on .la-perfume-bottle__fx-mist-2 { animation: la-perfume-bottle-mist-2 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-mist-3, .la-perfume-bottle.la-on .la-perfume-bottle__fx-mist-3 { animation: la-perfume-bottle-mist-3 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-mist-4, .la-perfume-bottle.la-on .la-perfume-bottle__fx-mist-4 { animation: la-perfume-bottle-mist-4 1.2s both; }
.la-perfume-bottle:hover .la-perfume-bottle__fx-mist-5, .la-perfume-bottle.la-on .la-perfume-bottle__fx-mist-5 { animation: la-perfume-bottle-mist-5 1.2s both; }
@keyframes la-perfume-bottle-bulb {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: scale(.68, .74); stroke-width: 2.7; }
  20% { transform: scale(.68, .74); stroke-width: 2.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { transform: scale(.68, .74); stroke-width: 2.7; }
  63% { transform: scale(.68, .74); stroke-width: 2.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { transform: none; stroke-width: 2; }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-perfume-bottle-press {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  26% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-perfume-bottle-dot-1 {
  0% { opacity: 1; transform: none; }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: translate(-6px, 0px) scale(.1); animation-timing-function: steps(1, end); }
  24.1% { opacity: 0; transform: translate(2.40px, 0.00px) scale(.4); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(2.40px, 0.00px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-perfume-bottle-dot-2 {
  0% { opacity: 1; transform: none; }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: translate(-4px, -2.6px) scale(.1); animation-timing-function: steps(1, end); }
  25.1% { opacity: 0; transform: translate(5.40px, 2.50px) scale(.4); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(5.40px, 2.50px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { opacity: 1; transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-perfume-bottle-dot-3 {
  0% { opacity: 1; transform: none; }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: translate(-4px, 2.6px) scale(.1); animation-timing-function: steps(1, end); }
  26.1% { opacity: 0; transform: translate(5.40px, -2.50px) scale(.4); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(5.40px, -2.50px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-perfume-bottle-mist-1 {
  0% { opacity: 0; transform: translate(3.80px, 3.30px) scale(.4); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(3.80px, 3.30px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  42% { opacity: 1; transform: translate(-4px, -2px) scale(.1); animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-perfume-bottle-mist-2 {
  0% { opacity: 0; transform: translate(5.80px, 0.00px) scale(.4); animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: translate(5.80px, 0.00px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  44% { opacity: 1; transform: translate(-4px, 0px) scale(.1); animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-perfume-bottle-mist-3 {
  0% { opacity: 0; transform: translate(3.80px, -3.30px) scale(.4); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: translate(3.80px, -3.30px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  42% { opacity: 1; transform: translate(-4px, 2px) scale(.1); animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-perfume-bottle-mist-4 {
  0% { opacity: 0; transform: translate(2.00px, 1.90px) scale(.4); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(2.00px, 1.90px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  42% { opacity: 1; transform: translate(-3px, -1px) scale(.1); animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-perfume-bottle-mist-5 {
  0% { opacity: 0; transform: translate(2.00px, -1.90px) scale(.4); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translate(2.00px, -1.90px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  42% { opacity: 1; transform: translate(-3px, 1px) scale(.1); animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@media (prefers-reduced-motion: reduce) { .la-perfume-bottle .la-perfume-bottle__bulb, .la-perfume-bottle .la-perfume-bottle__fx-press, .la-perfume-bottle .la-perfume-bottle__dot-1, .la-perfume-bottle .la-perfume-bottle__dot-2, .la-perfume-bottle .la-perfume-bottle__dot-3, .la-perfume-bottle .la-perfume-bottle__fx-mist-1, .la-perfume-bottle .la-perfume-bottle__fx-mist-2, .la-perfume-bottle .la-perfume-bottle__fx-mist-3, .la-perfume-bottle .la-perfume-bottle__fx-mist-4, .la-perfume-bottle .la-perfume-bottle__fx-mist-5 { animation: none !important; } }
`

export function PerfumeBottleIcon({ size = 24, animate, className, ...props }: PerfumeBottleIconProps) {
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
      className={`la-perfume-bottle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5 22h6.072" />
      <path d="M15 5c8-1 8.328 7.676 5 9.536" />
      <path d="M15.802 10.308C14.776 9.465 14 8.496 14 7" />
      <path className="la-perfume-bottle__dot-2" d="M2 2h.01" />
      <path className="la-perfume-bottle__dot-3" d="M2 7h.01" />
      <path className="la-perfume-bottle__dot-1" d="M5 4.5h.01" />
      <circle className="la-perfume-bottle__fx-mist-1" cx="3.6" cy="1.2" r="1.3" fill="currentColor" stroke="none" />
      <circle className="la-perfume-bottle__fx-mist-2" cx="1.6" cy="4.5" r="1.6" fill="currentColor" stroke="none" />
      <circle className="la-perfume-bottle__fx-mist-3" cx="3.6" cy="7.8" r="1.3" fill="currentColor" stroke="none" />
      <circle className="la-perfume-bottle__fx-mist-4" cx="5.4" cy="2.6" r="1" fill="currentColor" stroke="none" />
      <circle className="la-perfume-bottle__fx-mist-5" cx="5.4" cy="6.4" r="1" fill="currentColor" stroke="none" />
      <path d="M8.127 22A8 8 0 0 1 4 15a3 3 0 0 1 .879-2.121C6.879 10.879 10 10 10 7" />
      <g className="la-perfume-bottle__bulb">
        <circle className="la-perfume-bottle__fx-press" cx="18" cy="18" r="4" fill="currentColor" />
        <circle cx="18" cy="18" r="4" />
      </g>
      <rect x="9" y="2" width="6" height="5" rx="1" />
    </svg>
  )
}

export default PerfumeBottleIcon
