import { type SVGProps } from 'react'

export interface SportShoeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the run: the heel comes down flat and pushes off again, twice, and at each push-off the speed line shoots out behind it.
// The shoe bends through three drawn poses, so the line keeps its weight.
const css = `
.la-sport-shoe .la-sport-shoe__fx-a, .la-sport-shoe .la-sport-shoe__fx-b, .la-sport-shoe .la-sport-shoe__fx-c { opacity: 0; }
.la-sport-shoe:hover .la-sport-shoe__shoe, .la-sport-shoe.la-on .la-sport-shoe__shoe { animation: la-sport-shoe-shoe 0.88s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-a, .la-sport-shoe.la-on .la-sport-shoe__fx-a { animation: la-sport-shoe-a 0.88s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-b, .la-sport-shoe.la-on .la-sport-shoe__fx-b { animation: la-sport-shoe-b 0.88s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-c, .la-sport-shoe.la-on .la-sport-shoe__fx-c { animation: la-sport-shoe-c 0.88s both; }
.la-sport-shoe:hover .la-sport-shoe__dust, .la-sport-shoe.la-on .la-sport-shoe__dust { animation: la-sport-shoe-dust 0.88s both; }
@keyframes la-sport-shoe-shoe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.41% { opacity: 0; animation-timing-function: steps(1, end); }
  33.18% { opacity: 1; animation-timing-function: steps(1, end); }
  47.73% { opacity: 0; animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 1; }
}
@keyframes la-sport-shoe-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.41% { opacity: 1; animation-timing-function: steps(1, end); }
  7.73% { opacity: 0; animation-timing-function: steps(1, end); }
  28.86% { opacity: 1; animation-timing-function: steps(1, end); }
  33.18% { opacity: 0; animation-timing-function: steps(1, end); }
  47.73% { opacity: 1; animation-timing-function: steps(1, end); }
  52.05% { opacity: 0; animation-timing-function: steps(1, end); }
  73.18% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.73% { opacity: 1; animation-timing-function: steps(1, end); }
  11.82% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  28.86% { opacity: 0; animation-timing-function: steps(1, end); }
  52.05% { opacity: 1; animation-timing-function: steps(1, end); }
  56.14% { opacity: 0; animation-timing-function: steps(1, end); }
  69.32% { opacity: 1; animation-timing-function: steps(1, end); }
  73.18%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.82% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  56.14% { opacity: 1; animation-timing-function: steps(1, end); }
  69.32%, 100% { opacity: 0; }
}
@keyframes la-sport-shoe-dust {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.23% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  10.45% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.18% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.73% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.55% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  54.77% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  71.59% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.5%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sport-shoe .la-sport-shoe__shoe, .la-sport-shoe .la-sport-shoe__fx-a, .la-sport-shoe .la-sport-shoe__fx-b, .la-sport-shoe .la-sport-shoe__fx-c, .la-sport-shoe .la-sport-shoe__dust { animation: none !important; } }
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
      <path className="la-sport-shoe__dust" pathLength={1} d="M19 18h3" />
      <g className="la-sport-shoe__shoe">
        <path d="m15 10.42 4.8-5.07" />
        <path d="M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14" />
      </g>
      <g className="la-sport-shoe__fx-a">
        <path className="la-sport-shoe__fx-a-s" d="M15.18 11.36L19.86 6.83" />
        <path className="la-sport-shoe__fx-a-s" d="M9.5 22L21.12 10.76A1.84 1.84 0 0 0 21.09 7.9L16.16 3.61A0.92 0.92 0 0 0 14.65 4.28L14.55 6.18A1.84 1.84 0 0 1 13.16 7.9L9.49 8.77A0.92 0.92 0 0 0 8.82 9.63C8.46 15.13 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      </g>
      <g className="la-sport-shoe__fx-b">
        <path className="la-sport-shoe__fx-b-s" d="M16.17 13.78L20.82 10.81" />
        <path className="la-sport-shoe__fx-b-s" d="M9.5 22L21.06 14.64A1.52 1.52 0 0 0 21.6 12.06L18.49 7.05A0.76 0.76 0 0 0 17.15 7.31L16.69 8.98A1.52 1.52 0 0 1 15.24 10.2L12.12 10.12A0.76 0.76 0 0 0 11.41 10.73C10.41 15.35 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      </g>
      <g className="la-sport-shoe__fx-c">
        <path className="la-sport-shoe__fx-c-s" d="M17.91 18.17L20.4 18.17" />
        <path className="la-sport-shoe__fx-c-s" d="M9.5 22L21.46 22.01A1.38 1.38 0 0 0 22.87 19.86L22.32 13.13A0.69 0.69 0 0 0 21.16 12.55L20.16 13.88A1.38 1.38 0 0 1 18.54 14.16L16.1 12.17A0.69 0.69 0 0 0 15.31 12.32C13.33 15.66 5.92 18 4 18A2 2 0 0 0 4 22L18 22" />
      </g>
    </svg>
  )
}

export default SportShoeIcon
