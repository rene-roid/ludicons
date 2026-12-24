import { type SVGProps, useId } from 'react'

export interface SportShoeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Light-up trainers: the heel comes down flat, stomp, and the whole shoe flashes; it pushes off on its toes, stomp,
// flashes again, and pushes off once more, leaving a streak of speed behind it.
const css = `
.la-sport-shoe .la-sport-shoe__fx-stripe { opacity: 0; }
.la-sport-shoe:hover .la-sport-shoe__shoe, .la-sport-shoe.la-on .la-sport-shoe__shoe { animation: la-sport-shoe-shoe 1.06s both; }
.la-sport-shoe:hover .la-sport-shoe__stripe, .la-sport-shoe.la-on .la-sport-shoe__stripe { animation: la-sport-shoe-stripe 1.06s both; }
.la-sport-shoe:hover .la-sport-shoe__lit, .la-sport-shoe.la-on .la-sport-shoe__lit { animation: la-sport-shoe-lit 1.06s both; }
.la-sport-shoe:hover .la-sport-shoe__fx-stripe, .la-sport-shoe.la-on .la-sport-shoe__fx-stripe { animation: la-sport-shoe-prop-stripe 1.06s both; }
.la-sport-shoe:hover .la-sport-shoe__plain, .la-sport-shoe.la-on .la-sport-shoe__plain { animation: la-sport-shoe-plain 1.06s both; }
.la-sport-shoe:hover .la-sport-shoe__dust, .la-sport-shoe.la-on .la-sport-shoe__dust { animation: la-sport-shoe-dust 1.06s both; }
@keyframes la-sport-shoe-shoe {
  0% { d: path("M9.5 22L21.41 9.41A2 2 0 0 0 21.2 6.4L15.59 2.19A1 1 0 0 0 14 3L14 5A2 2 0 0 1 12.61 6.91L8.68 8.05A1 1 0 0 0 8 9C7.85 15 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  4.72% { d: path("M9.5 22L21.12 10.76A1.84 1.84 0 0 0 21.09 7.9L16.16 3.61A0.92 0.92 0 0 0 14.65 4.28L14.55 6.18A1.84 1.84 0 0 1 13.16 7.9L9.49 8.77A0.92 0.92 0 0 0 8.82 9.63C8.46 15.13 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  9.43% { d: path("M9.5 22L21.06 14.64A1.52 1.52 0 0 0 21.6 12.06L18.49 7.05A0.76 0.76 0 0 0 17.15 7.31L16.69 8.98A1.52 1.52 0 0 1 15.24 10.2L12.12 10.12A0.76 0.76 0 0 0 11.41 10.73C10.41 15.35 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  14.15%, 27.83% { d: path("M9.5 22L21.46 22.01A1.38 1.38 0 0 0 22.87 19.86L22.32 13.13A0.69 0.69 0 0 0 21.16 12.55L20.16 13.88A1.38 1.38 0 0 1 18.54 14.16L16.1 12.17A0.69 0.69 0 0 0 15.31 12.32C13.33 15.66 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  31.76% { d: path("M9.5 22L21.08 13.67A1.59 1.59 0 0 0 21.48 11.02L17.95 6.2A0.79 0.79 0 0 0 16.57 6.56L16.19 8.28A1.59 1.59 0 0 1 14.76 9.63L11.51 9.79A0.79 0.79 0 0 0 10.81 10.46C9.96 15.29 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  35.69% { d: path("M9.5 22L21.16 10.23A1.9 1.9 0 0 0 21.04 7.32L15.84 3.11A0.95 0.95 0 0 0 14.31 3.84L14.25 5.77A1.9 1.9 0 0 1 12.88 7.56L9.12 8.55A0.95 0.95 0 0 0 8.45 9.44C8.19 15.09 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  39.62%, 44.34% { d: path("M9.5 22L21.41 9.41A2 2 0 0 0 21.2 6.4L15.59 2.19A1 1 0 0 0 14 3L14 5A2 2 0 0 1 12.61 6.91L8.68 8.05A1 1 0 0 0 8 9C7.85 15 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  47.48% { d: path("M9.5 22L21.12 10.76A1.84 1.84 0 0 0 21.09 7.9L16.16 3.61A0.92 0.92 0 0 0 14.65 4.28L14.55 6.18A1.84 1.84 0 0 1 13.16 7.9L9.49 8.77A0.92 0.92 0 0 0 8.82 9.63C8.46 15.13 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  50.63% { d: path("M9.5 22L21.06 14.64A1.52 1.52 0 0 0 21.6 12.06L18.49 7.05A0.76 0.76 0 0 0 17.15 7.31L16.69 8.98A1.52 1.52 0 0 1 15.24 10.2L12.12 10.12A0.76 0.76 0 0 0 11.41 10.73C10.41 15.35 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  53.77%, 67.45% { d: path("M9.5 22L21.46 22.01A1.38 1.38 0 0 0 22.87 19.86L22.32 13.13A0.69 0.69 0 0 0 21.16 12.55L20.16 13.88A1.38 1.38 0 0 1 18.54 14.16L16.1 12.17A0.69 0.69 0 0 0 15.31 12.32C13.33 15.66 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  73.27% { d: path("M9.5 22L21.08 13.67A1.59 1.59 0 0 0 21.48 11.02L17.95 6.2A0.79 0.79 0 0 0 16.57 6.56L16.19 8.28A1.59 1.59 0 0 1 14.76 9.63L11.51 9.79A0.79 0.79 0 0 0 10.81 10.46C9.96 15.29 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  79.09% { d: path("M9.5 22L21.16 10.23A1.9 1.9 0 0 0 21.04 7.32L15.84 3.11A0.95 0.95 0 0 0 14.31 3.84L14.25 5.77A1.9 1.9 0 0 1 12.88 7.56L9.12 8.55A0.95 0.95 0 0 0 8.45 9.44C8.19 15.09 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  84.91% { d: path("M9.5 22L21.41 9.41A2 2 0 0 0 21.2 6.4L15.59 2.19A1 1 0 0 0 14 3L14 5A2 2 0 0 1 12.61 6.91L8.68 8.05A1 1 0 0 0 8 9C7.85 15 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); animation-timing-function: linear; }
  100% { d: path("M9.5 22L21.41 9.41A2 2 0 0 0 21.2 6.4L15.59 2.19A1 1 0 0 0 14 3L14 5A2 2 0 0 1 12.61 6.91L8.68 8.05A1 1 0 0 0 8 9C7.85 15 5.92 18 4 18A2 2 0 0 0 4 22L18 22"); }
}
@keyframes la-sport-shoe-stripe {
  0% { d: path("M15 10.42L19.8 5.35"); animation-timing-function: linear; }
  4.72% { d: path("M15.18 11.36L19.86 6.83"); animation-timing-function: linear; }
  9.43% { d: path("M16.17 13.78L20.82 10.81"); animation-timing-function: linear; }
  14.15%, 27.83% { d: path("M17.91 18.17L22.73 18.18"); animation-timing-function: linear; }
  31.76% { d: path("M15.94 13.17L20.6 9.82"); animation-timing-function: linear; }
  35.69% { d: path("M15.05 11.01L19.75 6.27"); animation-timing-function: linear; }
  39.62%, 44.34% { d: path("M15 10.42L19.8 5.35"); animation-timing-function: linear; }
  47.48% { d: path("M15.18 11.36L19.86 6.83"); animation-timing-function: linear; }
  50.63% { d: path("M16.17 13.78L20.82 10.81"); animation-timing-function: linear; }
  53.77%, 67.45% { d: path("M17.91 18.17L22.73 18.18"); animation-timing-function: linear; }
  73.27% { d: path("M15.94 13.17L20.6 9.82"); animation-timing-function: linear; }
  79.09% { d: path("M15.05 11.01L19.75 6.27"); animation-timing-function: linear; }
  84.91% { d: path("M15 10.42L19.8 5.35"); animation-timing-function: linear; }
  100% { d: path("M15 10.42L19.8 5.35"); }
}
@keyframes la-sport-shoe-lit {
  0% { fill: none; animation-timing-function: steps(1, end); }
  14.15% { fill: currentColor; animation-timing-function: steps(1, end); }
  26.89% { fill: none; animation-timing-function: steps(1, end); }
  53.77% { fill: currentColor; animation-timing-function: steps(1, end); }
  66.51% { fill: none; animation-timing-function: steps(1, end); }
  100% { fill: none; }
}
@keyframes la-sport-shoe-prop-stripe {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.15% { opacity: 1; animation-timing-function: steps(1, end); }
  26.89% { opacity: 0; animation-timing-function: steps(1, end); }
  53.77% { opacity: 1; animation-timing-function: steps(1, end); }
  66.51% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-sport-shoe-plain {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.15% { opacity: 0; animation-timing-function: steps(1, end); }
  26.89% { opacity: 1; animation-timing-function: steps(1, end); }
  53.77% { opacity: 0; animation-timing-function: steps(1, end); }
  66.51% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-sport-shoe-dust {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.26% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  12.36% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  28.3% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.62% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.89% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  51.98% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  67.92% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.02%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sport-shoe .la-sport-shoe__shoe, .la-sport-shoe .la-sport-shoe__stripe, .la-sport-shoe .la-sport-shoe__lit, .la-sport-shoe .la-sport-shoe__fx-stripe, .la-sport-shoe .la-sport-shoe__plain, .la-sport-shoe .la-sport-shoe__dust { animation: none !important; } }
`

export function SportShoeIcon({ size = 24, animate, className, ...props }: SportShoeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stripeId = `la-sport-shoe-stripe-${uid}`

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
      <defs>
        <mask id={stripeId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-sport-shoe__fx-stripe" stroke="black" strokeWidth={1.3} strokeLinecap="round" d="M4 19.4h18M9.7 13.6l1.3 2M12.4 12l1.3 2" />
        </mask>
      </defs>
      <path className="la-sport-shoe__dust" pathLength={1} d="M19 18h3" />
      <g className="la-sport-shoe__plain">
        <path className="la-sport-shoe__stripe" d="m15 10.42 4.8-5.07" />
      </g>
      <g mask={`url(#${stripeId})`}>
        <g className="la-sport-shoe__lit">
          <path className="la-sport-shoe__shoe" d="M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14" />
        </g>
      </g>
    </svg>
  )
}

export default SportShoeIcon
