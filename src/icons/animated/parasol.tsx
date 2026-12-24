import { type SVGProps } from 'react'

export interface ParasolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Beach season: the parasol folds down tight against its pole, waits, and is thrown open with a snap, its stripes
// spread out across it in the sun; then the stripes thin out and it is plain again.
const css = `
.la-parasol .la-parasol__fx-canopy, .la-parasol .la-parasol__fx-stripes { opacity: 0; }
.la-parasol:hover .la-parasol__canopy, .la-parasol.la-on .la-parasol__canopy { animation: la-parasol-canopy 1.2s both; }
.la-parasol:hover .la-parasol__fx-canopy, .la-parasol.la-on .la-parasol__fx-canopy { animation: la-parasol-prop-canopy 1.2s both; }
.la-parasol:hover .la-parasol__fx-stripes, .la-parasol.la-on .la-parasol__fx-stripes { animation: la-parasol-prop-stripes 1.2s both; }
.la-parasol:hover .la-parasol__pole, .la-parasol.la-on .la-parasol__pole { animation: la-parasol-pole 1.2s both; }
@keyframes la-parasol-canopy {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  91.67% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-parasol-prop-canopy {
  0% { opacity: 0; d: path("M9.78 -1.09C8.79 -5.71 4.72 -9 0 -9C-4.72 -9 -8.79 -5.71 -9.78 -1.09C-9.88 -0.51 -9.43 0 -8.84 0L8.84 0C9.43 0 9.88 -0.51 9.78 -1.09Z"); animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; d: path("M9.78 -1.09C8.79 -5.71 4.72 -9 0 -9C-4.72 -9 -8.79 -5.71 -9.78 -1.09C-9.88 -0.51 -9.43 0 -8.84 0L8.84 0C9.43 0 9.88 -0.51 9.78 -1.09Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { opacity: 1; d: path("M1.7 5C1.6 -5 0.5 -9 0 -9C-0.5 -9 -1.6 -5 -1.7 5C-1.78 5.46 -1.42 5.6 -0.95 5.6L0.95 5.6C1.42 5.6 1.78 5.46 1.7 5Z"); animation-timing-function: linear; }
  33.33% { opacity: 1; d: path("M1.7 5C1.6 -5 0.5 -9 0 -9C-0.5 -9 -1.6 -5 -1.7 5C-1.78 5.46 -1.42 5.6 -0.95 5.6L0.95 5.6C1.42 5.6 1.78 5.46 1.7 5Z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; d: path("M9.78 -1.09C8.79 -5.71 4.72 -9 0 -9C-4.72 -9 -8.79 -5.71 -9.78 -1.09C-9.88 -0.51 -9.43 0 -8.84 0L8.84 0C9.43 0 9.88 -0.51 9.78 -1.09Z"); animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; d: path("M9.78 -1.09C8.79 -5.71 4.72 -9 0 -9C-4.72 -9 -8.79 -5.71 -9.78 -1.09C-9.88 -0.51 -9.43 0 -8.84 0L8.84 0C9.43 0 9.88 -0.51 9.78 -1.09Z"); }
}
@keyframes la-parasol-prop-stripes {
  0% { opacity: 0; d: path("M0 -9C0.25 -7.6 0.4 -3.6 0.4 5.2L-0.4 5.2C-0.4 -3.6 -0.25 -7.6 0 -9ZM0 -9C0.7 -7.7 1 -4 1 5.2L1.4 5.2C1.4 -4 0.92 -8.4 0 -9ZM0 -9C-0.7 -7.7 -1 -4 -1 5.2L-1.4 5.2C-1.4 -4 -0.92 -8.4 0 -9Z"); animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; d: path("M0 -9C0.25 -7.6 0.4 -3.6 0.4 5.2L-0.4 5.2C-0.4 -3.6 -0.25 -7.6 0 -9ZM0 -9C0.7 -7.7 1 -4 1 5.2L1.4 5.2C1.4 -4 0.92 -8.4 0 -9ZM0 -9C-0.7 -7.7 -1 -4 -1 5.2L-1.4 5.2C-1.4 -4 -0.92 -8.4 0 -9Z"); animation-timing-function: linear; }
  33.33% { opacity: 1; d: path("M0 -9C0.25 -7.6 0.4 -3.6 0.4 5.2L-0.4 5.2C-0.4 -3.6 -0.25 -7.6 0 -9ZM0 -9C0.7 -7.7 1 -4 1 5.2L1.4 5.2C1.4 -4 0.92 -8.4 0 -9ZM0 -9C-0.7 -7.7 -1 -4 -1 5.2L-1.4 5.2C-1.4 -4 -0.92 -8.4 0 -9Z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; d: path("M0 -9C1.3 -7.6 2.1 -3.6 2.1 0L-2.1 0C-2.1 -3.6 -1.3 -7.6 0 -9ZM0 -9C3.78 -7.7 5.4 -4 5.4 0L9.2 0C9.2 -4 6.07 -8.4 0 -9ZM0 -9C-3.78 -7.7 -5.4 -4 -5.4 0L-9.2 0C-9.2 -4 -6.07 -8.4 0 -9Z"); animation-timing-function: linear; }
  71.67% { opacity: 1; d: path("M0 -9C1.3 -7.6 2.1 -3.6 2.1 0L-2.1 0C-2.1 -3.6 -1.3 -7.6 0 -9ZM0 -9C3.78 -7.7 5.4 -4 5.4 0L9.2 0C9.2 -4 6.07 -8.4 0 -9ZM0 -9C-3.78 -7.7 -5.4 -4 -5.4 0L-9.2 0C-9.2 -4 -6.07 -8.4 0 -9Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { opacity: 1; d: path("M0 -9C0 -7.6 0 -3.6 0 0L0 0C0 -3.6 0 -7.6 0 -9ZM0 -9C6.44 -7.7 9.2 -4 9.2 0L9.2 0C9.2 -4 6.07 -8.4 0 -9ZM0 -9C-6.44 -7.7 -9.2 -4 -9.2 0L-9.2 0C-9.2 -4 -6.07 -8.4 0 -9Z"); animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; d: path("M0 -9C0 -7.6 0 -3.6 0 0L0 0C0 -3.6 0 -7.6 0 -9ZM0 -9C6.44 -7.7 9.2 -4 9.2 0L9.2 0C9.2 -4 6.07 -8.4 0 -9ZM0 -9C-6.44 -7.7 -9.2 -4 -9.2 0L-9.2 0C-9.2 -4 -6.07 -8.4 0 -9Z"); }
}
@keyframes la-parasol-pole {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.49; animation-timing-function: linear; }
  33.33% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-parasol .la-parasol__canopy, .la-parasol .la-parasol__fx-canopy, .la-parasol .la-parasol__fx-stripes, .la-parasol .la-parasol__pole { animation: none !important; } }
`

export function ParasolIcon({ size = 24, animate, className, ...props }: ParasolIconProps) {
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
      className={`la-parasol${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-parasol__pole" pathLength={1} d="M12.5 11.134 18.196 21" />
      <path className="la-parasol__canopy" d="M20.425 5.299a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413" />
      <g transform="translate(12.5 11.134) rotate(-30)">
        <path className="la-parasol__fx-stripes" fill="currentColor" stroke="none" d="M0 -9C0 -7.6 0 -3.6 0 0L0 0C0 -3.6 0 -7.6 0 -9ZM0 -9C6.44 -7.7 9.2 -4 9.2 0L9.2 0C9.2 -4 6.07 -8.4 0 -9ZM0 -9C-6.44 -7.7 -9.2 -4 -9.2 0L-9.2 0C-9.2 -4 -6.07 -8.4 0 -9Z" />
        <path className="la-parasol__fx-canopy" d="M9.78 -1.09C8.79 -5.71 4.72 -9 0 -9C-4.72 -9 -8.79 -5.71 -9.78 -1.09C-9.88 -0.51 -9.43 0 -8.84 0L8.84 0C9.43 0 9.88 -0.51 9.78 -1.09Z" />
      </g>
      <path d="M21 21H3" />
    </svg>
  )
}

export default ParasolIcon
