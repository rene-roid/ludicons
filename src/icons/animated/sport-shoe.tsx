import { type SVGProps } from 'react'

export interface SportShoeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One stride: the shoe rolls down towards the ground, its sole bending at the ball of the foot, and pushes off
// again, and the speed line shoots out behind it.
const css = `
.la-sport-shoe .la-sport-shoe__fx-p1 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p2 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p3 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p4 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p5 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p6 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p7 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p8 { opacity: 0; }
.la-sport-shoe .la-sport-shoe__fx-p9 { opacity: 0; }
.la-sport-shoe:hover .la-sport-shoe__fx-p1, .la-sport-shoe.la-on .la-sport-shoe__fx-p1 { animation: la-sport-shoe-fx-p1 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p2, .la-sport-shoe.la-on .la-sport-shoe__fx-p2 { animation: la-sport-shoe-fx-p2 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p3, .la-sport-shoe.la-on .la-sport-shoe__fx-p3 { animation: la-sport-shoe-fx-p3 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p4, .la-sport-shoe.la-on .la-sport-shoe__fx-p4 { animation: la-sport-shoe-fx-p4 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p5, .la-sport-shoe.la-on .la-sport-shoe__fx-p5 { animation: la-sport-shoe-fx-p5 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p6, .la-sport-shoe.la-on .la-sport-shoe__fx-p6 { animation: la-sport-shoe-fx-p6 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p7, .la-sport-shoe.la-on .la-sport-shoe__fx-p7 { animation: la-sport-shoe-fx-p7 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p8, .la-sport-shoe.la-on .la-sport-shoe__fx-p8 { animation: la-sport-shoe-fx-p8 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-p9, .la-sport-shoe.la-on .la-sport-shoe__fx-p9 { animation: la-sport-shoe-fx-p9 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__shoe, .la-sport-shoe.la-on .la-sport-shoe__shoe { animation: la-sport-shoe-shoe 0.9s both; }
.la-sport-shoe:hover .la-sport-shoe__line, .la-sport-shoe.la-on .la-sport-shoe__line { animation: la-sport-shoe-line 0.9s both; }
@keyframes la-sport-shoe-fx-p1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.88% { opacity: 1; animation-timing-function: steps(1, end); }
  8.63% { opacity: 0; animation-timing-function: steps(1, end); }
  69.59% { opacity: 1; animation-timing-function: steps(1, end); }
  74.11%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.63% { opacity: 1; animation-timing-function: steps(1, end); }
  11.39% { opacity: 0; animation-timing-function: steps(1, end); }
  66.26% { opacity: 1; animation-timing-function: steps(1, end); }
  69.59%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.39% { opacity: 1; animation-timing-function: steps(1, end); }
  13.81% { opacity: 0; animation-timing-function: steps(1, end); }
  63.33% { opacity: 1; animation-timing-function: steps(1, end); }
  66.26%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.81% { opacity: 1; animation-timing-function: steps(1, end); }
  16.11% { opacity: 0; animation-timing-function: steps(1, end); }
  60.56% { opacity: 1; animation-timing-function: steps(1, end); }
  63.33%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p5 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.11% { opacity: 1; animation-timing-function: steps(1, end); }
  18.41% { opacity: 0; animation-timing-function: steps(1, end); }
  57.78% { opacity: 1; animation-timing-function: steps(1, end); }
  60.56%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p6 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.41% { opacity: 1; animation-timing-function: steps(1, end); }
  20.83% { opacity: 0; animation-timing-function: steps(1, end); }
  54.85% { opacity: 1; animation-timing-function: steps(1, end); }
  57.78%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p7 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; animation-timing-function: steps(1, end); }
  23.6% { opacity: 0; animation-timing-function: steps(1, end); }
  51.52% { opacity: 1; animation-timing-function: steps(1, end); }
  54.85%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p8 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.6% { opacity: 1; animation-timing-function: steps(1, end); }
  27.34% { opacity: 0; animation-timing-function: steps(1, end); }
  47% { opacity: 1; animation-timing-function: steps(1, end); }
  51.52%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-fx-p9 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.34% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-shoe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.88% { opacity: 0; animation-timing-function: steps(1, end); }
  74.11%, 100% { opacity: 1; }
}
@keyframes la-sport-shoe-line {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  17.22% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  62.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  93.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sport-shoe .la-sport-shoe__fx-p1, .la-sport-shoe .la-sport-shoe__fx-p2, .la-sport-shoe .la-sport-shoe__fx-p3, .la-sport-shoe .la-sport-shoe__fx-p4, .la-sport-shoe .la-sport-shoe__fx-p5, .la-sport-shoe .la-sport-shoe__fx-p6, .la-sport-shoe .la-sport-shoe__fx-p7, .la-sport-shoe .la-sport-shoe__fx-p8, .la-sport-shoe .la-sport-shoe__fx-p9, .la-sport-shoe .la-sport-shoe__shoe, .la-sport-shoe .la-sport-shoe__line { animation: none !important; } }
`

export function SportShoeIcon({ size = 24, animate, className, ...props }: SportShoeIconProps) {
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
      className={`la-sport-shoe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-sport-shoe__line" pathLength={1} d="M19 18h3" />
      <g className="la-sport-shoe__shoe">
        <path d="m15 10.42 4.8-5.07" />
        <path d="M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14" />
      </g>
      <path className="la-sport-shoe__fx-p1" d="M15.04 10.63L19.81 5.68M9.5 22L21.35 9.71A1.96 1.96 0 0 0 21.18 6.73L15.72 2.51A0.98 0.98 0 0 0 14.14 3.28L14.12 5.26A1.96 1.96 0 0 1 12.73 7.13L8.86 8.21A0.98 0.98 0 0 0 8.18 9.14C7.98 15.33 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p2" d="M15.08 10.84L19.83 6.01M9.5 22L21.28 10.01A1.93 1.93 0 0 0 21.15 7.07L15.84 2.82A0.96 0.96 0 0 0 14.29 3.57L14.24 5.52A1.93 1.93 0 0 1 12.85 7.35L9.04 8.37A0.96 0.96 0 0 0 8.36 9.28C8.12 15.28 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p3" d="M15.12 11.05L19.84 6.34M9.5 22L21.22 10.31A1.89 1.89 0 0 0 21.13 7.4L15.97 3.14A0.95 0.95 0 0 0 14.43 3.85L14.37 5.79A1.89 1.89 0 0 1 12.98 7.57L9.22 8.53A0.95 0.95 0 0 0 8.55 9.42C8.26 15.22 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p4" d="M15.16 11.26L19.85 6.67M9.5 22L21.15 10.61A1.86 1.86 0 0 0 21.1 7.73L16.1 3.45A0.93 0.93 0 0 0 14.58 4.14L14.49 6.05A1.86 1.86 0 0 1 13.1 7.79L9.4 8.69A0.93 0.93 0 0 0 8.73 9.56C8.39 15.16 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p5" d="M15.29 11.63L19.97 7.27M9.5 22L21.11 11.19A1.8 1.8 0 0 0 21.15 8.36L16.42 3.99A0.9 0.9 0 0 0 14.93 4.62L14.79 6.49A1.8 1.8 0 0 1 13.39 8.16L9.78 8.92A0.9 0.9 0 0 0 9.11 9.75C8.68 15.15 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p6" d="M15.51 12.17L20.18 8.16M9.5 22L21.1 12.05A1.73 1.73 0 0 0 21.26 9.29L16.94 4.76A0.87 0.87 0 0 0 15.48 5.29L15.26 7.11A1.73 1.73 0 0 1 13.85 8.67L10.37 9.22A0.87 0.87 0 0 0 9.68 10C9.11 15.2 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p7" d="M15.73 12.7L20.39 9.04M9.5 22L21.09 12.92A1.66 1.66 0 0 0 21.37 10.21L17.45 5.52A0.83 0.83 0 0 0 16.04 5.96L15.74 7.74A1.66 1.66 0 0 1 14.32 9.18L10.95 9.52A0.83 0.83 0 0 0 10.26 10.24C9.54 15.25 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p8" d="M15.95 13.24L20.61 9.93M9.5 22L21.07 13.78A1.59 1.59 0 0 0 21.49 11.14L17.97 6.29A0.8 0.8 0 0 0 16.59 6.64L16.21 8.36A1.59 1.59 0 0 1 14.78 9.69L11.54 9.82A0.8 0.8 0 0 0 10.83 10.49C9.98 15.3 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      <path className="la-sport-shoe__fx-p9" d="M16.17 13.78L20.82 10.81M9.5 22L21.06 14.64A1.52 1.52 0 0 0 21.6 12.06L18.49 7.05A0.76 0.76 0 0 0 17.15 7.31L16.69 8.98A1.52 1.52 0 0 1 15.24 10.2L12.12 10.12A0.76 0.76 0 0 0 11.41 10.73C10.41 15.35 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
    </svg>
  )
}

export default SportShoeIcon
