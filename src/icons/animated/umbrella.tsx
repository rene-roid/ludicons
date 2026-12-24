import { type SVGProps } from 'react'

export interface UmbrellaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put up: the canopy folds down smoothly until the umbrella is rolled tight on its shaft, and after a beat it is
// pushed open again and its ribs run down the cloth and back up. The canopy moves through drawn poses, so its line
// keeps its weight.
const css = `
.la-umbrella .la-umbrella__fx-fold-1, .la-umbrella .la-umbrella__fx-fold-2, .la-umbrella .la-umbrella__fx-fold-3, .la-umbrella .la-umbrella__fx-fold-4, .la-umbrella .la-umbrella__fx-fold-5, .la-umbrella .la-umbrella__fx-fold-6, .la-umbrella .la-umbrella__fx-fold-7, .la-umbrella .la-umbrella__fx-fold-8, .la-umbrella .la-umbrella__fx-rib-1, .la-umbrella .la-umbrella__fx-rib-2 { opacity: 0; }
.la-umbrella:hover .la-umbrella__fx-fold-1, .la-umbrella.la-on .la-umbrella__fx-fold-1 { animation: la-umbrella-fold-1 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-2, .la-umbrella.la-on .la-umbrella__fx-fold-2 { animation: la-umbrella-fold-2 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-3, .la-umbrella.la-on .la-umbrella__fx-fold-3 { animation: la-umbrella-fold-3 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-4, .la-umbrella.la-on .la-umbrella__fx-fold-4 { animation: la-umbrella-fold-4 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-5, .la-umbrella.la-on .la-umbrella__fx-fold-5 { animation: la-umbrella-fold-5 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-6, .la-umbrella.la-on .la-umbrella__fx-fold-6 { animation: la-umbrella-fold-6 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-7, .la-umbrella.la-on .la-umbrella__fx-fold-7 { animation: la-umbrella-fold-7 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-fold-8, .la-umbrella.la-on .la-umbrella__fx-fold-8 { animation: la-umbrella-fold-8 1.05s both; }
.la-umbrella:hover .la-umbrella__whole, .la-umbrella.la-on .la-umbrella__whole { animation: la-umbrella-whole 1.05s both; }
.la-umbrella:hover .la-umbrella__fx-rib-1, .la-umbrella.la-on .la-umbrella__fx-rib-1, .la-umbrella:hover .la-umbrella__fx-rib-2, .la-umbrella.la-on .la-umbrella__fx-rib-2 { animation: la-umbrella-rib-1 1.05s both; }
@keyframes la-umbrella-fold-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; animation-timing-function: steps(1, end); }
  7.41% { opacity: 0; animation-timing-function: steps(1, end); }
  52.54% { opacity: 1; animation-timing-function: steps(1, end); }
  59.05%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.41% { opacity: 1; animation-timing-function: steps(1, end); }
  11.07% { opacity: 0; animation-timing-function: steps(1, end); }
  48.72% { opacity: 1; animation-timing-function: steps(1, end); }
  52.54%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.07% { opacity: 1; animation-timing-function: steps(1, end); }
  14.44% { opacity: 0; animation-timing-function: steps(1, end); }
  45.51% { opacity: 1; animation-timing-function: steps(1, end); }
  48.72%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.44% { opacity: 1; animation-timing-function: steps(1, end); }
  17.65% { opacity: 0; animation-timing-function: steps(1, end); }
  42.65% { opacity: 1; animation-timing-function: steps(1, end); }
  45.51%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-5 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; animation-timing-function: steps(1, end); }
  20.74% { opacity: 0; animation-timing-function: steps(1, end); }
  40.02% { opacity: 1; animation-timing-function: steps(1, end); }
  42.65%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-6 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.74% { opacity: 1; animation-timing-function: steps(1, end); }
  23.74% { opacity: 0; animation-timing-function: steps(1, end); }
  37.56% { opacity: 1; animation-timing-function: steps(1, end); }
  40.02%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-7 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.74% { opacity: 1; animation-timing-function: steps(1, end); }
  26.67% { opacity: 0; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; animation-timing-function: steps(1, end); }
  37.56%, 100% { opacity: 0; }
}
@keyframes la-umbrella-fold-8 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; animation-timing-function: steps(1, end); }
  35.24%, 100% { opacity: 0; }
}
@keyframes la-umbrella-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.86% { opacity: 0; animation-timing-function: steps(1, end); }
  59.05%, 100% { opacity: 1; }
}
@keyframes la-umbrella-rib-1 {
  0% { opacity: 0; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68.57%, 75.24% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  96.29%, 100% { opacity: 0; stroke-dasharray: 0.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-umbrella .la-umbrella__fx-fold-1, .la-umbrella .la-umbrella__fx-fold-2, .la-umbrella .la-umbrella__fx-fold-3, .la-umbrella .la-umbrella__fx-fold-4, .la-umbrella .la-umbrella__fx-fold-5, .la-umbrella .la-umbrella__fx-fold-6, .la-umbrella .la-umbrella__fx-fold-7, .la-umbrella .la-umbrella__fx-fold-8, .la-umbrella .la-umbrella__whole, .la-umbrella .la-umbrella__fx-rib-1, .la-umbrella .la-umbrella__fx-rib-2 { animation: none !important; } }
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
      <path className="la-umbrella__whole" d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" />
      <path className="la-umbrella__fx-fold-1" d="M20.54 13.15C21.18 13.15 21.66 12.52 21.48 11.88C20.36 7.39 16.47 4.17 12 4C7.53 4.17 3.64 7.39 2.52 11.88C2.34 12.52 2.82 13.15 3.46 13.15Z" />
      <path className="la-umbrella__fx-fold-2" d="M19.82 13.37C20.45 13.37 20.91 12.75 20.73 12.11C19.68 7.73 16.11 4.43 12 4C7.89 4.43 4.32 7.73 3.27 12.11C3.09 12.75 3.55 13.37 4.18 13.37Z" />
      <path className="la-umbrella__fx-fold-3" d="M18.85 13.69C19.45 13.69 19.88 13.06 19.7 12.43C18.76 8.19 15.62 4.79 12 4C8.38 4.79 5.24 8.19 4.3 12.43C4.12 13.06 4.55 13.69 5.15 13.69Z" />
      <path className="la-umbrella__fx-fold-4" d="M17.75 14.04C18.31 14.04 18.72 13.42 18.54 12.8C17.71 8.71 15.06 5.2 12 4C8.94 5.2 6.29 8.71 5.46 12.8C5.28 13.42 5.69 14.04 6.25 14.04Z" />
      <path className="la-umbrella__fx-fold-5" d="M16.21 14.54C16.73 14.54 17.1 13.92 16.91 13.3C16.25 9.44 14.28 5.77 12 4C9.72 5.77 7.75 9.44 7.09 13.3C6.9 13.92 7.27 14.54 7.79 14.54Z" />
      <path className="la-umbrella__fx-fold-6" d="M14.68 15.03C15.14 15.03 15.48 14.42 15.28 13.81C14.79 10.16 13.5 6.34 12 4C10.5 6.34 9.21 10.16 8.72 13.81C8.52 14.42 8.86 15.03 9.32 15.03Z" />
      <path className="la-umbrella__fx-fold-7" d="M13.79 15.31C14.22 15.31 14.54 14.71 14.34 14.11C13.95 10.58 13.05 6.67 12 4C10.95 6.67 10.05 10.58 9.66 14.11C9.46 14.71 9.78 15.31 10.21 15.31Z" />
      <path className="la-umbrella__fx-fold-8" d="M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z" fill="currentColor" />
      <path className="la-umbrella__fx-rib-1" pathLength={1} d="M10.9 4.6C9.2 6.8 8.4 9.6 8.3 13" />
      <path className="la-umbrella__fx-rib-2" pathLength={1} d="M13.1 4.6C14.8 6.8 15.6 9.6 15.7 13" />
    </svg>
  )
}

export default UmbrellaIcon
