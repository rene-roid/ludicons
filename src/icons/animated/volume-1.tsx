import type { SVGProps } from 'react'

export interface Volume1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half volume: on each of three beats the speaker thumps solid and pushes a new wave out of its mouth; the one that was
// there travels on, spreads and dies at the edge, and the last wave out stays where the icon draws it.
// Shared by the volumes: the louder the setting, the further the waves get.
const css = `
.la-volume-1 .la-volume-1__speaker { transform-box: view-box; transform-origin: 2px 12px; }
.la-volume-1 .la-volume-1__fx-wave-1, .la-volume-1 .la-volume-1__fx-wave-2, .la-volume-1 .la-volume-1__fx-wave-3, .la-volume-1 .la-volume-1__fx-wave-4 { opacity: 0; }
.la-volume-1:hover .la-volume-1__speaker, .la-volume-1.la-on .la-volume-1__speaker { animation: la-volume-1-speaker 1.15s both; }
.la-volume-1:hover .la-volume-1__cone, .la-volume-1.la-on .la-volume-1__cone { animation: la-volume-1-cone 1.15s both; }
.la-volume-1:hover .la-volume-1__wave, .la-volume-1.la-on .la-volume-1__wave { animation: la-volume-1-wave 1.15s both; }
.la-volume-1:hover .la-volume-1__fx-wave-1, .la-volume-1.la-on .la-volume-1__fx-wave-1 { animation: la-volume-1-wave-1 1.15s both; }
.la-volume-1:hover .la-volume-1__fx-wave-2, .la-volume-1.la-on .la-volume-1__fx-wave-2 { animation: la-volume-1-wave-2 1.15s both; }
.la-volume-1:hover .la-volume-1__fx-wave-3, .la-volume-1.la-on .la-volume-1__fx-wave-3 { animation: la-volume-1-wave-3 1.15s both; }
.la-volume-1:hover .la-volume-1__fx-wave-4, .la-volume-1.la-on .la-volume-1__fx-wave-4 { animation: la-volume-1-wave-4 1.15s both; }
@keyframes la-volume-1-speaker {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.5% { transform: none; animation-timing-function: steps(1, end); }
  33.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.8% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.3% { transform: none; animation-timing-function: steps(1, end); }
  61.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.7% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.1% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-volume-1-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  6.1% { fill: currentColor; animation-timing-function: steps(1, end); }
  79.1% { fill: currentColor; animation-timing-function: linear; }
  87% { fill: transparent; }
  100% { fill: transparent; }
}
@keyframes la-volume-1-wave {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.1% { opacity: 0; animation-timing-function: steps(1, end); }
  81.7% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-volume-1-wave-1 {
  0% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  24.3% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  28.7% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
  100% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
}
@keyframes la-volume-1-wave-2 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  24.3% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  52.2% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  56.5% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
  100% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
}
@keyframes la-volume-1-wave-3 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  52.2% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  61.7% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  80% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  84.3% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
  100% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
}
@keyframes la-volume-1-wave-4 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  61.7% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  81.7% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@media (prefers-reduced-motion: reduce) { .la-volume-1 .la-volume-1__speaker, .la-volume-1 .la-volume-1__cone, .la-volume-1 .la-volume-1__wave, .la-volume-1 .la-volume-1__fx-wave-1, .la-volume-1 .la-volume-1__fx-wave-2, .la-volume-1 .la-volume-1__fx-wave-3, .la-volume-1 .la-volume-1__fx-wave-4 { animation: none !important; } }
`

export function Volume1Icon({ size = 24, animate, className, ...props }: Volume1IconProps) {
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
      className={`la-volume-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-volume-1__speaker">
        <path className="la-volume-1__cone" d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      </g>
      <path className="la-volume-1__wave" d="M16 9a5 5 0 0 1 0 6" />
      <path className="la-volume-1__fx-wave-1" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-1__fx-wave-2" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-1__fx-wave-3" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-1__fx-wave-4" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
    </svg>
  )
}

export default Volume1Icon
