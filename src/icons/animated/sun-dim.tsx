import { type SVGProps, useId } from 'react'

export interface SunDimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned up and dimmed: the dots grow out into full rays one after another round the clock while the sun fills up
// with light; it shines for a moment, then all the rays sink back to dots together and the light goes down.
const css = `
.la-sun-dim .la-sun-dim__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-sun-dim .la-sun-dim__fx-ink, .la-sun-dim .la-sun-dim__fx-ray-0, .la-sun-dim .la-sun-dim__fx-ray-1, .la-sun-dim .la-sun-dim__fx-ray-2, .la-sun-dim .la-sun-dim__fx-ray-3, .la-sun-dim .la-sun-dim__fx-ray-4, .la-sun-dim .la-sun-dim__fx-ray-5, .la-sun-dim .la-sun-dim__fx-ray-6, .la-sun-dim .la-sun-dim__fx-ray-7 { opacity: 0; }
.la-sun-dim:hover .la-sun-dim__hole, .la-sun-dim.la-on .la-sun-dim__hole { animation: la-sun-dim-hole 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ink, .la-sun-dim.la-on .la-sun-dim__fx-ink { animation: la-sun-dim-fx-ink 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-0, .la-sun-dim.la-on .la-sun-dim__fx-ray-0 { animation: la-sun-dim-fx-ray-0 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-1, .la-sun-dim.la-on .la-sun-dim__fx-ray-1 { animation: la-sun-dim-fx-ray-1 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-2, .la-sun-dim.la-on .la-sun-dim__fx-ray-2 { animation: la-sun-dim-fx-ray-2 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-3, .la-sun-dim.la-on .la-sun-dim__fx-ray-3 { animation: la-sun-dim-fx-ray-3 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-4, .la-sun-dim.la-on .la-sun-dim__fx-ray-4 { animation: la-sun-dim-fx-ray-4 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-5, .la-sun-dim.la-on .la-sun-dim__fx-ray-5 { animation: la-sun-dim-fx-ray-5 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-6, .la-sun-dim.la-on .la-sun-dim__fx-ray-6 { animation: la-sun-dim-fx-ray-6 0.95s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-7, .la-sun-dim.la-on .la-sun-dim__fx-ray-7 { animation: la-sun-dim-fx-ray-7 0.95s both; }
@keyframes la-sun-dim-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  23.16%, 58.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-sun-dim-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  93.68%, 100% { opacity: 0; }
}
@keyframes la-sun-dim-fx-ray-0 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  8.42% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30.53%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-1 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.11% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34.21%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-2 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  37.89%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-3 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.47% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41.58%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-4 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23.16% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45.26%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-5 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26.84% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48.95%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-6 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.53% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52.63%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-dim-fx-ray-7 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.21% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56.32%, 62.11% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-dim .la-sun-dim__hole, .la-sun-dim .la-sun-dim__fx-ink, .la-sun-dim .la-sun-dim__fx-ray-0, .la-sun-dim .la-sun-dim__fx-ray-1, .la-sun-dim .la-sun-dim__fx-ray-2, .la-sun-dim .la-sun-dim__fx-ray-3, .la-sun-dim .la-sun-dim__fx-ray-4, .la-sun-dim .la-sun-dim__fx-ray-5, .la-sun-dim .la-sun-dim__fx-ray-6, .la-sun-dim .la-sun-dim__fx-ray-7 { animation: none !important; } }
`

export function SunDimIcon({ size = 24, animate, className, ...props }: SunDimIconProps) {
  const id = `la-sun-dim-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sun-dim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-sun-dim__hole" cx="12" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-sun-dim__fx-ray-0" d="M12 4V1.8" />
      <path className="la-sun-dim__fx-ray-1" d="m17.66 6.34 1.55-1.55" />
      <path className="la-sun-dim__fx-ray-2" d="M20 12h2.2" />
      <path className="la-sun-dim__fx-ray-3" d="m17.66 17.66 1.55 1.55" />
      <path className="la-sun-dim__fx-ray-4" d="M12 20v2.2" />
      <path className="la-sun-dim__fx-ray-5" d="m6.34 17.66-1.55 1.55" />
      <path className="la-sun-dim__fx-ray-6" d="M4 12H1.8" />
      <path className="la-sun-dim__fx-ray-7" d="M6.34 6.34 4.79 4.79" />
      <circle cx="12" cy="12" r="4" />
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-sun-dim__fx-ink" cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
      </g>
      <path d="M12 4h.01" />
      <path d="M17.657 6.343h.01" />
      <path d="M20 12h.01" />
      <path d="M17.657 17.657h.01" />
      <path d="M12 20h.01" />
      <path d="M6.343 17.657h.01" />
      <path d="M4 12h.01" />
      <path d="M6.343 6.343h.01" />
    </svg>
  )
}

export default SunDimIcon
