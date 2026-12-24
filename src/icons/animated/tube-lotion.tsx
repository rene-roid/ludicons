import { type SVGProps } from 'react'

export interface TubeLotionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed: the tube is pinched in at the waist twice, and each time the lotion inside is pushed up, then sinks back as the tube springs
// out again. The pinch runs through three drawn poses, so the line keeps its weight.
const css = `
.la-tube-lotion .la-tube-lotion__fx-half, .la-tube-lotion .la-tube-lotion__fx-near, .la-tube-lotion .la-tube-lotion__fx-full { opacity: 0; }
.la-tube-lotion:hover .la-tube-lotion__rest, .la-tube-lotion.la-on .la-tube-lotion__rest { animation: la-tube-lotion-rest 0.82s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-half, .la-tube-lotion.la-on .la-tube-lotion__fx-half { animation: la-tube-lotion-half 0.82s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-near, .la-tube-lotion.la-on .la-tube-lotion__fx-near { animation: la-tube-lotion-near 0.82s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-full, .la-tube-lotion.la-on .la-tube-lotion__fx-full { animation: la-tube-lotion-full 0.82s both; }
@keyframes la-tube-lotion-rest {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.1% { opacity: 0; animation-timing-function: steps(1, end); }
  40.24% { opacity: 1; animation-timing-function: steps(1, end); }
  52.44% { opacity: 0; animation-timing-function: steps(1, end); }
  86.59%, 100% { opacity: 1; }
}
@keyframes la-tube-lotion-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; animation-timing-function: steps(1, end); }
  10.98% { opacity: 0; animation-timing-function: steps(1, end); }
  35.37% { opacity: 1; animation-timing-function: steps(1, end); }
  40.24% { opacity: 0; animation-timing-function: steps(1, end); }
  52.44% { opacity: 1; animation-timing-function: steps(1, end); }
  57.32% { opacity: 0; animation-timing-function: steps(1, end); }
  81.71% { opacity: 1; animation-timing-function: steps(1, end); }
  86.59%, 100% { opacity: 0; }
}
@keyframes la-tube-lotion-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.98% { opacity: 1; animation-timing-function: steps(1, end); }
  15.24% { opacity: 0; animation-timing-function: steps(1, end); }
  31.1% { opacity: 1; animation-timing-function: steps(1, end); }
  35.37% { opacity: 0; animation-timing-function: steps(1, end); }
  57.32% { opacity: 1; animation-timing-function: steps(1, end); }
  61.59% { opacity: 0; animation-timing-function: steps(1, end); }
  77.44% { opacity: 1; animation-timing-function: steps(1, end); }
  81.71%, 100% { opacity: 0; }
}
@keyframes la-tube-lotion-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.24% { opacity: 1; animation-timing-function: steps(1, end); }
  31.1% { opacity: 0; animation-timing-function: steps(1, end); }
  61.59% { opacity: 1; animation-timing-function: steps(1, end); }
  77.44%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tube-lotion .la-tube-lotion__rest, .la-tube-lotion .la-tube-lotion__fx-half, .la-tube-lotion .la-tube-lotion__fx-near, .la-tube-lotion .la-tube-lotion__fx-full { animation: none !important; } }
`

export function TubeLotionIcon({ size = 24, animate, className, ...props }: TubeLotionIconProps) {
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
      className={`la-tube-lotion${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M15 18v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3" />
      <g className="la-tube-lotion__rest">
        <path d="M17 2a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6a8 8 0 0 0-1.6-4.8A2 2 0 0 1 7 2z" />
        <path d="M7 10a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
      </g>
      <g className="la-tube-lotion__fx-half">
        <path className="la-tube-lotion__fx-half-s" d="M16.99 2C17.75 2 18.44 2.43 18.75 3.11C19.06 3.78 18.94 4.59 18.44 5.2C17.25 6.58 16.46 8.27 16.22 10C16.22 12 16.51 14 16.8 16C16.9 17.1 16.06 18 14.97 18C12.99 18 11.01 18 9.03 18C7.94 18 7.1 17.1 7.2 16C7.5 14 7.78 12 7.78 10C7.54 8.27 6.75 6.58 5.56 5.2C5.06 4.59 4.94 3.78 5.25 3.11C5.56 2.43 6.25 2 7.01 2Z" />
        <path className="la-tube-lotion__fx-half-s" d="M7.6 9.2C9.14 8.5 10.68 8.5 12 9.2C13.32 9.9 14.86 9.9 16.4 9.2" />
      </g>
      <g className="la-tube-lotion__fx-near">
        <path className="la-tube-lotion__fx-near-s" d="M16.98 2C17.74 2 18.42 2.43 18.72 3.11C19 3.78 18.83 4.59 18.28 5.2C16.95 6.58 15.92 8.27 15.44 10C15.44 12 16.01 14 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16C7.99 14 8.56 12 8.56 10C8.08 8.27 7.05 6.58 5.72 5.2C5.17 4.59 5 3.78 5.28 3.11C5.58 2.43 6.26 2 7.02 2Z" />
        <path className="la-tube-lotion__fx-near-s" d="M8.2 8.4C9.53 7.7 10.86 7.7 12 8.4C13.14 9.1 14.47 9.1 15.8 8.4" />
      </g>
      <g className="la-tube-lotion__fx-full">
        <path className="la-tube-lotion__fx-full-s" d="M16.97 2C17.73 2 18.41 2.43 18.7 3.11C18.95 3.78 18.75 4.59 18.17 5.2C16.74 6.58 15.54 8.27 14.89 10C14.89 12 15.66 14 16.46 16C16.73 17.1 15.99 18 14.92 18C12.97 18 11.03 18 9.08 18C8.01 18 7.27 17.1 7.54 16C8.34 14 9.11 12 9.11 10C8.46 8.27 7.26 6.58 5.83 5.2C5.25 4.59 5.05 3.78 5.3 3.11C5.59 2.43 6.27 2 7.03 2Z" />
        <path className="la-tube-lotion__fx-full-s" d="M8.1 7.6C9.46 6.9 10.83 6.9 12 7.6C13.17 8.3 14.54 8.3 15.9 7.6" />
      </g>
    </svg>
  )
}

export default TubeLotionIcon
