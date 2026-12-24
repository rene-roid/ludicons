import { useId, type SVGProps } from 'react'

export interface PhilippinePesoPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hop on the jeepney: the peso takes the passenger seat as a jeepney comes rolling up, all lamps and chrome, jumps over a
// pothole and honks twice, its headlights flashing; then it drives off and the peso gets out.
const css = `
.la-philippine-peso-playful { overflow: visible; }
.la-philippine-peso-playful .la-philippine-peso-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-philippine-peso-playful .la-philippine-peso-playful__fx-jeep, .la-philippine-peso-playful .la-philippine-peso-playful__fx-honk, .la-philippine-peso-playful .la-philippine-peso-playful__fx-lamps { opacity: 0; }
.la-philippine-peso-playful .la-philippine-peso-playful__fx-jeep-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-philippine-peso-playful .la-philippine-peso-playful__fx-seat { opacity: 0; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__fx-seat, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__fx-seat { animation: la-philippine-peso-playful-seat 1.3s steps(1, end) both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__sign, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__sign { animation: la-philippine-peso-playful-sign 1.3s both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__real, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__real { animation: la-philippine-peso-playful-real 1.3s steps(1, end) both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__fx-jeep, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__fx-jeep { animation: la-philippine-peso-playful-fx-jeep 1.3s steps(1, end) both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__fx-jeep-in, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__fx-jeep-in { animation: la-philippine-peso-playful-fx-jeep-in 1.3s both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__fx-honk, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__fx-honk { animation: la-philippine-peso-playful-fx-honk 1.3s steps(1, end) both; }
.la-philippine-peso-playful:hover .la-philippine-peso-playful__fx-lamps, .la-philippine-peso-playful.la-on .la-philippine-peso-playful__fx-lamps { animation: la-philippine-peso-playful-fx-lamps 1.3s steps(1, end) both; }
@keyframes la-philippine-peso-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77%, 77% { transform: translate(-.2px, -3.6px) scale(.48); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-philippine-peso-playful-real {
  0% { opacity: 1; }
  10.77% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-philippine-peso-playful-fx-jeep {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-philippine-peso-playful-fx-jeep-in {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  10.77% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.38% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.77%, 70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { transform: translateY(-3.6px) scale(0); }
}
@keyframes la-philippine-peso-playful-fx-honk {
  0% { opacity: 0; stroke-dasharray: 3.4 9; stroke-dashoffset: 3.4; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: 3.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: -3.4; animation-timing-function: steps(1, end); }
  51.1% { opacity: 0; stroke-dasharray: 3.4 9; stroke-dashoffset: 3.4; animation-timing-function: steps(1, end); }
  53% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: 3.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 60% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69% { opacity: 1; stroke-dasharray: 3.4 9; stroke-dashoffset: -3.4; animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; stroke-dasharray: 3.4 9; stroke-dashoffset: -3.4; }
}
@keyframes la-philippine-peso-playful-fx-lamps {
  0%, 42% { opacity: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 47% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51%, 53% { opacity: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57%, 60% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69%, 100% { opacity: 0; }
}
@keyframes la-philippine-peso-playful-seat {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-philippine-peso-playful .la-philippine-peso-playful__fx-seat, .la-philippine-peso-playful .la-philippine-peso-playful__sign, .la-philippine-peso-playful .la-philippine-peso-playful__real, .la-philippine-peso-playful .la-philippine-peso-playful__fx-jeep, .la-philippine-peso-playful .la-philippine-peso-playful__fx-jeep-in, .la-philippine-peso-playful .la-philippine-peso-playful__fx-honk, .la-philippine-peso-playful .la-philippine-peso-playful__fx-lamps { animation: none !important; } }
`

export function PhilippinePesoPlayfulIcon({ size = 24, animate, className, ...props }: PhilippinePesoPlayfulIconProps) {
  const id = `la-philippine-peso-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-philippine-peso-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-glass`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path fill="#000" stroke="none" d="M5.2 3.4h13.6v9.8H5.2z" />
          <circle cx="5.9" cy="17" r="1.7" fill="#000" stroke="none" />
          <circle cx="18.1" cy="17" r="1.7" fill="#000" stroke="none" />
          <path stroke="#000" strokeWidth={1.2} d="M10 15.8v2.4M12 15.8v2.4M14 15.8v2.4" />
        </mask>
      </defs>
      <g className="la-philippine-peso-playful__real">
        <g className="la-philippine-peso-playful__sign">
          <path d="M4 12h16" />
          <path d="M4 8h16" />
          <path d="M6 20V5a1 1 0 0 1 1-1h5a6 6 0 0 1 0 12H6" />
        </g>
      </g>
      <g className="la-philippine-peso-playful__fx-jeep">
        <g className="la-philippine-peso-playful__fx-jeep-in">
          <path className="la-philippine-peso-playful__fx-jeep-in-art" fill="currentColor" stroke="none" mask={`url(#${id}-glass)`} d="M4.6 1.2h14.8a1 1 0 0 1 1 .9L21 13h.4a1.6 1.6 0 0 1 1.6 1.6v4.6a.8.8 0 0 1-.8.8H1.8a.8.8 0 0 1-.8-.8v-4.6A1.6 1.6 0 0 1 2.6 13H3l.6-10.9a1 1 0 0 1 1-.9z" />
          <path className="la-philippine-peso-playful__fx-jeep-in-art" fill="currentColor" stroke="none" d="M3 20.8h4.4v1.7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM16.6 20.8H21v1.7a1 1 0 0 1-1 1h-2.4a1 1 0 0 1-1-1zM5-1h3V.4H5zM10.5-2h3V.4h-3zM16-1h3V.4h-3z" />
          <g transform="translate(6.04 2.64) scale(.48)" strokeWidth={2.5}><path className="la-philippine-peso-playful__fx-seat" d="M4 12h16M4 8h16M6 20V5a1 1 0 0 1 1-1h5a6 6 0 0 1 0 12H6" /></g>
          <g className="la-philippine-peso-playful__fx-lamps" fill="currentColor" stroke="none"><circle className="la-philippine-peso-playful__fx-lamps-art" cx="5.9" cy="17" r="2" /><circle className="la-philippine-peso-playful__fx-lamps-art" cx="18.1" cy="17" r="2" /></g>
        </g>
      </g>
      <path className="la-philippine-peso-playful__fx-honk" d="m-1 13.5-3-1.6M-1.4 17h-3.4M25 13.5l3-1.6M25.4 17h3.4" />
    </svg>
  )
}

export default PhilippinePesoPlayfulIcon
