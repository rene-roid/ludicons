import { type SVGProps } from 'react'

export interface UmbrellaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put up: the umbrella folds down tight against its shaft, waits a beat, and is snapped open, the canopy pulled taut over its
// ribs, which run down it and up again. The canopy moves through three drawn poses, so the line keeps its weight.
const css = `
.la-umbrella .la-umbrella__fx-half, .la-umbrella .la-umbrella__fx-near, .la-umbrella .la-umbrella__fx-shut, .la-umbrella .la-umbrella__fx-rib { opacity: 0; }
.la-umbrella:hover .la-umbrella__canopy, .la-umbrella.la-on .la-umbrella__canopy { animation: la-umbrella-canopy 0.9s both; }
.la-umbrella:hover .la-umbrella__fx-half, .la-umbrella.la-on .la-umbrella__fx-half { animation: la-umbrella-half 0.9s both; }
.la-umbrella:hover .la-umbrella__fx-near, .la-umbrella.la-on .la-umbrella__fx-near { animation: la-umbrella-near 0.9s both; }
.la-umbrella:hover .la-umbrella__fx-shut, .la-umbrella.la-on .la-umbrella__fx-shut { animation: la-umbrella-shut 0.9s both; }
.la-umbrella:hover .la-umbrella__fx-rib, .la-umbrella.la-on .la-umbrella__fx-rib { animation: la-umbrella-rib 0.9s both; }
@keyframes la-umbrella-canopy {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.89% { opacity: 0; animation-timing-function: steps(1, end); }
  44.44%, 100% { opacity: 1; }
}
@keyframes la-umbrella-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.89% { opacity: 1; animation-timing-function: steps(1, end); }
  8.33% { opacity: 0; animation-timing-function: steps(1, end); }
  41.11% { opacity: 1; animation-timing-function: steps(1, end); }
  44.44%, 100% { opacity: 0; }
}
@keyframes la-umbrella-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  12.78% { opacity: 0; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; animation-timing-function: steps(1, end); }
  41.11%, 100% { opacity: 0; }
}
@keyframes la-umbrella-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.78% { opacity: 1; animation-timing-function: steps(1, end); }
  37.78%, 100% { opacity: 0; }
}
@keyframes la-umbrella-rib {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.44% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.22%, 75.56% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.22% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.78%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-umbrella .la-umbrella__canopy, .la-umbrella .la-umbrella__fx-half, .la-umbrella .la-umbrella__fx-near, .la-umbrella .la-umbrella__fx-shut, .la-umbrella .la-umbrella__fx-rib { animation: none !important; } }
`

export function UmbrellaIcon({ size = 24, animate, className, ...props }: UmbrellaIconProps) {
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
      className={`la-umbrella${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 13v7a2 2 0 0 0 4 0" />
      <path d="M12 2v2" />
      <path className="la-umbrella__canopy" d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" />
      <path className="la-umbrella__fx-half" d="M17.75 14.04C18.31 14.04 18.72 13.42 18.54 12.8C17.71 8.71 15.06 5.2 12 4C8.95 5.2 6.29 8.71 5.46 12.8C5.28 13.42 5.69 14.04 6.25 14.04Z" />
      <path className="la-umbrella__fx-near" d="M14.68 15.03C15.14 15.03 15.48 14.42 15.28 13.81C14.79 10.16 13.5 6.34 12 4C10.5 6.34 9.21 10.16 8.72 13.81C8.52 14.42 8.86 15.03 9.32 15.03Z" />
      <path className="la-umbrella__fx-shut" fill="currentColor" d="M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z" />
      <path className="la-umbrella__fx-rib" pathLength={1} d="M10.2 6.6C9 8.3 8.4 10.3 8.3 12.6" />
      <path className="la-umbrella__fx-rib" pathLength={1} d="M13.8 6.6C15 8.3 15.6 10.3 15.7 12.6" />
    </svg>
  )
}

export default UmbrellaIcon
