import { type SVGProps } from 'react'

export interface ParasolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put up: the parasol folds down tight against its pole, waits a beat, and is snapped open, the canopy pulled taut over its
// ribs, which run down it and up again. The canopy moves through three drawn poses, so the line keeps its weight. Same as umbrella.
const css = `
.la-parasol .la-parasol__fx-half, .la-parasol .la-parasol__fx-near, .la-parasol .la-parasol__fx-shut, .la-parasol .la-parasol__fx-rib { opacity: 0; }
.la-parasol:hover .la-parasol__canopy, .la-parasol.la-on .la-parasol__canopy { animation: la-parasol-canopy 0.9s both; }
.la-parasol:hover .la-parasol__fx-half, .la-parasol.la-on .la-parasol__fx-half { animation: la-parasol-half 0.9s both; }
.la-parasol:hover .la-parasol__fx-near, .la-parasol.la-on .la-parasol__fx-near { animation: la-parasol-near 0.9s both; }
.la-parasol:hover .la-parasol__fx-shut, .la-parasol.la-on .la-parasol__fx-shut { animation: la-parasol-shut 0.9s both; }
.la-parasol:hover .la-parasol__fx-rib, .la-parasol.la-on .la-parasol__fx-rib { animation: la-parasol-rib 0.9s both; }
@keyframes la-parasol-canopy {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.89% { opacity: 0; animation-timing-function: steps(1, end); }
  44.44%, 100% { opacity: 1; }
}
@keyframes la-parasol-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.89% { opacity: 1; animation-timing-function: steps(1, end); }
  8.33% { opacity: 0; animation-timing-function: steps(1, end); }
  41.11% { opacity: 1; animation-timing-function: steps(1, end); }
  44.44%, 100% { opacity: 0; }
}
@keyframes la-parasol-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  12.78% { opacity: 0; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; animation-timing-function: steps(1, end); }
  41.11%, 100% { opacity: 0; }
}
@keyframes la-parasol-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.78% { opacity: 1; animation-timing-function: steps(1, end); }
  37.78%, 100% { opacity: 0; }
}
@keyframes la-parasol-rib {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.44% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.22%, 75.56% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.22% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.78%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-parasol .la-parasol__canopy, .la-parasol .la-parasol__fx-half, .la-parasol .la-parasol__fx-near, .la-parasol .la-parasol__fx-shut, .la-parasol .la-parasol__fx-rib { animation: none !important; } }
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
      <path d="M12.5 11.134 18.196 21" />
      <path className="la-parasol__canopy" d="M20.425 5.299a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413" />
      <g transform="translate(12.5 11.134) rotate(-30)">
        <path className="la-parasol__fx-half" d="M6.55 1.35C5.91 -5.43 3.03 -9 0 -9C-3.03 -9 -5.91 -5.43 -6.55 1.35C-6.64 1.88 -6.23 2.24 -5.68 2.24L5.68 2.24C6.23 2.24 6.64 1.88 6.55 1.35Z" />
        <path className="la-parasol__fx-near" d="M3.48 3.66C3.18 -5.16 1.43 -9 0 -9C-1.43 -9 -3.18 -5.16 -3.48 3.66C-3.56 4.15 -3.18 4.37 -2.69 4.37L2.69 4.37C3.18 4.37 3.56 4.15 3.48 3.66Z" />
        <path className="la-parasol__fx-shut" fill="currentColor" d="M1.7 5C1.6 -5 0.5 -9 0 -9C-0.5 -9 -1.6 -5 -1.7 5C-1.78 5.46 -1.42 5.6 -0.95 5.6L0.95 5.6C1.42 5.6 1.78 5.46 1.7 5Z" />
        <path className="la-parasol__fx-rib" pathLength={1} d="M-1.7 -6.4C-2.8 -4.8 -3.5 -2.8 -3.7 -0.4" />
        <path className="la-parasol__fx-rib" pathLength={1} d="M1.7 -6.4C2.8 -4.8 3.5 -2.8 3.7 -0.4" />
      </g>
      <path d="M21 21H3" />
    </svg>
  )
}

export default ParasolIcon
