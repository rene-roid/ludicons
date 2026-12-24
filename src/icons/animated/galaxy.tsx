import { type SVGProps } from 'react'

export interface GalaxyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning in space: the two arms wind up into the ring round the core and swing out again, and each star shines
// brighter for a moment as the end of its arm comes round to it.
const css = `
.la-galaxy:hover .la-galaxy__arm-1, .la-galaxy.la-on .la-galaxy__arm-1 { animation: la-galaxy-arm-1 1.05s both; }
.la-galaxy:hover .la-galaxy__arm-2, .la-galaxy.la-on .la-galaxy__arm-2 { animation: la-galaxy-arm-2 1.05s both; }
.la-galaxy:hover .la-galaxy__star-1, .la-galaxy.la-on .la-galaxy__star-1, .la-galaxy:hover .la-galaxy__star-2, .la-galaxy.la-on .la-galaxy__star-2 { animation: la-galaxy-star-1 1.05s both; }
.la-galaxy:hover .la-galaxy__core, .la-galaxy.la-on .la-galaxy__core { animation: la-galaxy-core 1.05s both; }
@keyframes la-galaxy-arm-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.57%, 32.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.36; animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  78.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-galaxy-arm-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.57%, 32.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  78.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-galaxy-star-1 {
  0%, 45.71% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  62.86%, 66.67% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { stroke-width: 2px; }
}
@keyframes la-galaxy-core {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.57%, 34.29% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.1%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-galaxy .la-galaxy__arm-1, .la-galaxy .la-galaxy__arm-2, .la-galaxy .la-galaxy__star-1, .la-galaxy .la-galaxy__star-2, .la-galaxy .la-galaxy__core { animation: none !important; } }
`

export function GalaxyIcon({ size = 24, animate, className, ...props }: GalaxyIconProps) {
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
      className={`la-galaxy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-galaxy__arm-1" pathLength={1} d="M16.005 15.108a5.041 6.52 28.25 0 0-8.008-6.217 5.041 6.52 28.25 0 0 8.008 6.217A11.884 7.288-60.76 0 1 4.029 7.001" />
      <path className="la-galaxy__star-1" d="M17 21h.01" />
      <path className="la-galaxy__star-2" d="M7 3h.01" />
      <path className="la-galaxy__arm-2" pathLength={1} d="M7.997 8.891a11.885 7.288-60.756 0 1 11.977 8.107" />
      <circle className="la-galaxy__core" cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}

export default GalaxyIcon
