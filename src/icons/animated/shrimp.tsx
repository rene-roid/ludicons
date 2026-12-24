import { type SVGProps, useId } from 'react'

export interface ShrimpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning pink: the colour runs through the shrimp from its head round to its tail, leaving the seams of its
// shell and its eye in white, and runs on out the same way.
const css = `
.la-shrimp .la-shrimp__fx-pink { opacity: 0; }
.la-shrimp:hover .la-shrimp__fx-pink, .la-shrimp.la-on .la-shrimp__fx-pink { animation: la-shrimp-fx-pink 1.05s both; }
.la-shrimp:hover .la-shrimp__run, .la-shrimp.la-on .la-shrimp__run { animation: la-shrimp-run 1.05s both; }
@keyframes la-shrimp-fx-pink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-shrimp-run {
  0%, 1.9% { transform: translate(19px, 0px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  40%, 55.24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95.24% { transform: translate(-19px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shrimp .la-shrimp__fx-pink, .la-shrimp .la-shrimp__run { animation: none !important; } }
`

export function ShrimpIcon({ size = 24, animate, className, ...props }: ShrimpIconProps) {
  const id = `la-shrimp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shrimp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-run`}>
          <rect className="la-shrimp__run" x="1.5" y="6" width="18.5" height="18" />
        </clipPath>
        <mask id={`${id}-seams`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.8" d="M10 8a8.5 8.5 0 0 0 0 8M8 16c-2 0-4.5-4-4-6" />
          <circle cx="13" cy="12" r="1.2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-shrimp__fx-pink">
            <rect className="la-shrimp__run" x="1.5" y="6" width="18.5" height="18" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2-.5 2.5-1" />
      <path d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 0 1 0-5H12a7 7 0 0 0 7-7V8" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M10 8a8.5 8.5 0 0 0 0 8" />
        <path d="M8 16c-2 0-4.5-4-4-6" />
        <path d="M13 12h.01" />
      </g>
      <g mask={`url(#${id}-seams)`}>
        <g clipPath={`url(#${id}-run)`}>
          <path className="la-shrimp__fx-pink" fill="currentColor" stroke="none" d="M19 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21a2.5 2.5 0 0 1 0-5H12a7 7 0 0 0 7-7z" />
        </g>
      </g>
    </svg>
  )
}

export default ShrimpIcon
