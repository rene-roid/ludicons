import type { SVGProps } from 'react'

export interface CartonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Straight from the cow: black patches splash onto the carton one after another until it is as spotted as a Friesian,
// the box hopping a pixel with each one; it shows them off, then they shrink away into the edges.
const css = `
.la-carton__fx-spot-1, .la-carton__fx-spot-2, .la-carton__fx-spot-3 { opacity: 0; transform-box: view-box; }
.la-carton__fx-spot-1 { transform-origin: 5px 14px; }
.la-carton__fx-spot-2 { transform-origin: 19px 17px; }
.la-carton__fx-spot-3 { transform-origin: 10px 22px; }
.la-carton:hover .la-carton__box, .la-carton.la-on .la-carton__box { animation: la-carton-hop 1.2s both; }
.la-carton:hover .la-carton__fx-spot-1, .la-carton.la-on .la-carton__fx-spot-1 { animation: la-carton-spot-1 1.2s both; }
.la-carton:hover .la-carton__fx-spot-2, .la-carton.la-on .la-carton__fx-spot-2 { animation: la-carton-spot-2 1.2s both; }
.la-carton:hover .la-carton__fx-spot-3, .la-carton.la-on .la-carton__fx-spot-3 { animation: la-carton-spot-3 1.2s both; }
@keyframes la-carton-hop {
0% { transform: none; }
8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
12% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
21% { transform: none; }
22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
26% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
35% { transform: none; }
36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
40% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
49% { transform: none; }
100% { transform: none; }
}
@keyframes la-carton-spot-1 {
0%, 7.9% { opacity: 0; transform: scale(.3); }
8% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
17%, 74% { opacity: 1; transform: none; animation-timing-function: ease-in; }
83% { opacity: 1; transform: scale(.3); }
83.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-carton-spot-2 {
0%, 21.9% { opacity: 0; transform: scale(.3); }
22% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
31%, 79% { opacity: 1; transform: none; animation-timing-function: ease-in; }
88% { opacity: 1; transform: scale(.3); }
88.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-carton-spot-3 {
0%, 35.9% { opacity: 0; transform: scale(.3); }
36% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
45%, 84% { opacity: 1; transform: none; animation-timing-function: ease-in; }
93% { opacity: 1; transform: scale(.3); }
93.1%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-carton .la-carton__box, .la-carton .la-carton__fx-spot-1, .la-carton .la-carton__fx-spot-2, .la-carton .la-carton__fx-spot-3 { animation: none !important; } }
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
        <path className="la-carton__fx-spot-1" d="M5 11.6c2.2-1 4.8-.2 4.7 2S7.6 16.9 5 16.2z" fill="currentColor" stroke="none" />
        <path className="la-carton__fx-spot-2" d="M19 14.6c-2-.9-4 .1-3.8 2.2s2 2.7 3.8 2.1z" fill="currentColor" stroke="none" />
        <path className="la-carton__fx-spot-3" d="M7.2 22c-.4-2.4 1-3.6 2.8-3.4s3 1.2 3 3.4z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CartonIcon
