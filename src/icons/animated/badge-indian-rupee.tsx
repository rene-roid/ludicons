import { useId, type SVGProps } from 'react'

export interface BadgeIndianRupeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed: ink closes in from the rim until the badge is one solid seal, the rupee sign is
// drawn on it stroke by stroke in white and held, and the seal opens up again from the middle.
const css = `
.la-badge-indian-rupee .la-badge-indian-rupee__hole { transform-box: view-box; transform-origin: 12px 12px;; }
.la-badge-indian-rupee .la-badge-indian-rupee__fx-ink { opacity: 0; }
.la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-1, .la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-2, .la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-3 { opacity: 0; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__hole, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__hole { animation: la-badge-indian-rupee-hole 1.05s both; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__fx-ink, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__fx-ink { animation: la-badge-indian-rupee-ink 1.05s both; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__fx-cut-1, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__fx-cut-1 { animation: la-badge-indian-rupee-cut-1 1.05s both; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__fx-cut-2, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__fx-cut-2 { animation: la-badge-indian-rupee-cut-2 1.05s both; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__fx-cut-3, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__fx-cut-3 { animation: la-badge-indian-rupee-cut-3 1.05s both; }
@keyframes la-badge-indian-rupee-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-badge-indian-rupee-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-badge-indian-rupee-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.56%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-indian-rupee-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  26.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-indian-rupee-cut-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  45.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-indian-rupee .la-badge-indian-rupee__hole, .la-badge-indian-rupee .la-badge-indian-rupee__fx-ink, .la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-1, .la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-2, .la-badge-indian-rupee .la-badge-indian-rupee__fx-cut-3 { animation: none !important; } }
`

export function BadgeIndianRupeeIcon({ size = 24, animate, className, ...props }: BadgeIndianRupeeIconProps) {
  const id = `la-badge-indian-rupee-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-indian-rupee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-indian-rupee__fx-cut-1" pathLength={1} d="M8 8h8" />
            <path className="la-badge-indian-rupee__fx-cut-2" pathLength={1} d="m13 17-5-1h1a4 4 0 0 0 0-8" />
            <path className="la-badge-indian-rupee__fx-cut-3" pathLength={1} d="M8 12h8" />
            <path className="la-badge-indian-rupee__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-indian-rupee__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M8 8h8" />
        <path d="m13 17-5-1h1a4 4 0 0 0 0-8" />
        <path d="M8 12h8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-indian-rupee__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeIndianRupeeIcon
