import { useId, type SVGProps } from 'react'

export interface BadgeExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the rim until the badge is one solid seal, the stem of the exclamation mark shoots down
// it from the top in white and stops, its dot lands under it, and the seal opens up again from the middle.
const css = `
.la-badge-exclamation-point .la-badge-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px;; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-ink { opacity: 0; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-dot, .la-badge-exclamation-point .la-badge-exclamation-point__fx-stem { opacity: 0; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-dot { transform-box: view-box; transform-origin: 12px 16px;; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__hole, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__hole { animation: la-badge-exclamation-point-hole 1.05s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-ink, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-ink { animation: la-badge-exclamation-point-ink 1.05s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-stem, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-stem { animation: la-badge-exclamation-point-stem 1.05s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-dot, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-dot { animation: la-badge-exclamation-point-dot 1.05s both; }
@keyframes la-badge-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-badge-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-badge-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: .3636 2; stroke-dashoffset: .3; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: .3; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38%, 100% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: -.6364; }
}
@keyframes la-badge-exclamation-point-dot {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43% { opacity: 1; transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-exclamation-point .la-badge-exclamation-point__hole, .la-badge-exclamation-point .la-badge-exclamation-point__fx-ink, .la-badge-exclamation-point .la-badge-exclamation-point__fx-stem, .la-badge-exclamation-point .la-badge-exclamation-point__fx-dot { animation: none !important; } }
`

export function BadgeExclamationPointIcon({ size = 24, animate, className, ...props }: BadgeExclamationPointIconProps) {
  const id = `la-badge-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-exclamation-point__fx-stem" pathLength={1} d="M12 1v11" />
            <path className="la-badge-exclamation-point__fx-dot" d="M12 16h.01" />
            <path className="la-badge-exclamation-point__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-exclamation-point__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeExclamationPointIcon
