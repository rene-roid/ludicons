import { useId, type SVGProps } from 'react'

export interface BadgeExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A warning beacon: the whole badge flashes solid with the exclamation mark cut out of it, twice short and once long,
// the mark standing up bigger and light rays shooting off the corners with every flash, then it opens up again from the middle.
const css = `
.la-badge-exclamation-point .la-badge-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-ink { opacity: 0; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-tick { opacity: 0; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-mark { opacity: 0; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__hole, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__hole { animation: la-badge-exclamation-point-hole 1.3s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-ink, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-ink { animation: la-badge-exclamation-point-ink 1.3s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-mark, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-mark { animation: la-badge-exclamation-point-mark 1.3s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-tick, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-tick { animation: la-badge-exclamation-point-tick 1.3s both; }
@keyframes la-badge-exclamation-point-hole {
  0% { transform: scale(1); animation-timing-function: steps(1, end); }
  5% { transform: scale(0); animation-timing-function: steps(1, end); }
  16% { transform: scale(1); animation-timing-function: steps(1, end); }
  28% { transform: scale(0); animation-timing-function: steps(1, end); }
  39% { transform: scale(1); animation-timing-function: steps(1, end); }
  51% { transform: scale(0); animation-timing-function: steps(1, end); }
  81% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-exclamation-point-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-exclamation-point-mark {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(1.35); animation-timing-function: linear; }
  16% { opacity: 1; transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(1.35); animation-timing-function: linear; }
  39% { opacity: 1; transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: scale(1.35); animation-timing-function: linear; }
  66% { opacity: 1; transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-badge-exclamation-point-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  40.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  51% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  69.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-exclamation-point .la-badge-exclamation-point__hole, .la-badge-exclamation-point .la-badge-exclamation-point__fx-ink, .la-badge-exclamation-point .la-badge-exclamation-point__fx-mark, .la-badge-exclamation-point .la-badge-exclamation-point__fx-tick { animation: none !important; } }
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
            <path className="la-badge-exclamation-point__fx-mark" d="M12 8v4M12 16h.01" />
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
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} d="M20.7 3.3l1.7-1.7" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} d="M3.3 3.3 1.6 1.6" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} d="M20.7 20.7l1.7 1.7" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} d="M3.3 20.7l-1.7 1.7" />
    </svg>
  )
}

export default BadgeExclamationPointIcon
