import { useId, type SVGProps } from 'react'

export interface BadgePoundSterlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed: ink closes in from the rim until the badge is one solid seal, the pound sign is
// drawn on it stroke by stroke in white and held, and the seal opens up again from the middle.
const css = `
.la-badge-pound-sterling .la-badge-pound-sterling__hole { transform-box: view-box; transform-origin: 12px 12px;; }
.la-badge-pound-sterling .la-badge-pound-sterling__fx-ink { opacity: 0; }
.la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-1, .la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-2, .la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-3 { opacity: 0; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__hole, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__hole { animation: la-badge-pound-sterling-hole 1.05s both; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__fx-ink, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__fx-ink { animation: la-badge-pound-sterling-ink 1.05s both; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__fx-cut-1, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__fx-cut-1 { animation: la-badge-pound-sterling-cut-1 1.05s both; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__fx-cut-2, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__fx-cut-2 { animation: la-badge-pound-sterling-cut-2 1.05s both; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__fx-cut-3, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__fx-cut-3 { animation: la-badge-pound-sterling-cut-3 1.05s both; }
@keyframes la-badge-pound-sterling-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-badge-pound-sterling-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-badge-pound-sterling-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-pound-sterling-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  36.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.9%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-pound-sterling-cut-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  46.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-pound-sterling .la-badge-pound-sterling__hole, .la-badge-pound-sterling .la-badge-pound-sterling__fx-ink, .la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-1, .la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-2, .la-badge-pound-sterling .la-badge-pound-sterling__fx-cut-3 { animation: none !important; } }
`

export function BadgePoundSterlingIcon({ size = 24, animate, className, ...props }: BadgePoundSterlingIconProps) {
  const id = `la-badge-pound-sterling-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-pound-sterling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-pound-sterling__fx-cut-1" pathLength={1} d="M10 16V9.5a2.5 2.5 0 0 1 5 0" />
            <path className="la-badge-pound-sterling__fx-cut-2" pathLength={1} d="M8 16h7" />
            <path className="la-badge-pound-sterling__fx-cut-3" pathLength={1} d="M8 12h4" />
            <path className="la-badge-pound-sterling__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-pound-sterling__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M10 16V9.5a2.5 2.5 0 0 1 5 0" />
        <path d="M8 16h7" />
        <path d="M8 12h4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-pound-sterling__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgePoundSterlingIcon
