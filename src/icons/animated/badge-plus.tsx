import { useId, type SVGProps } from 'react'

export interface BadgePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// On this one a single bar is cut into it, and a second one swings up out of it: one more. (badge-minus is the reverse.)
const css = `
.la-badge-plus .la-badge-plus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-plus .la-badge-plus__fx-ink { opacity: 0; }
.la-badge-plus .la-badge-plus__fx-tick { opacity: 0; }
.la-badge-plus .la-badge-plus__fx-bar, .la-badge-plus .la-badge-plus__fx-upright { opacity: 0; }
.la-badge-plus .la-badge-plus__fx-upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-plus:hover .la-badge-plus__hole, .la-badge-plus.la-on .la-badge-plus__hole { animation: la-badge-plus-hole 1.3s both; }
.la-badge-plus:hover .la-badge-plus__fx-ink, .la-badge-plus.la-on .la-badge-plus__fx-ink { animation: la-badge-plus-ink 1.3s both; }
.la-badge-plus:hover .la-badge-plus__fx-bar, .la-badge-plus.la-on .la-badge-plus__fx-bar { animation: la-badge-plus-bar 1.3s both; }
.la-badge-plus:hover .la-badge-plus__fx-upright, .la-badge-plus.la-on .la-badge-plus__fx-upright { animation: la-badge-plus-upright 1.3s both; }
.la-badge-plus:hover .la-badge-plus__fx-tick, .la-badge-plus.la-on .la-badge-plus__fx-tick { animation: la-badge-plus-tick 1.3s both; }
@keyframes la-badge-plus-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-plus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-plus-bar {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-plus-upright {
  0% { opacity: 0; transform: rotate(-90deg); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: rotate(-90deg); animation-timing-function: linear; }
  34% { opacity: 1; transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  52% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-badge-plus-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  64.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-plus .la-badge-plus__hole, .la-badge-plus .la-badge-plus__fx-ink, .la-badge-plus .la-badge-plus__fx-bar, .la-badge-plus .la-badge-plus__fx-upright, .la-badge-plus .la-badge-plus__fx-tick { animation: none !important; } }
`

export function BadgePlusIcon({ size = 24, animate, className, ...props }: BadgePlusIconProps) {
  const id = `la-badge-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-plus__fx-bar" pathLength={1} d="M8 12h8" />
            <path className="la-badge-plus__fx-upright" d="M12 8v8" />
            <path className="la-badge-plus__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-plus__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="8" y2="16" />
        <line x1="8" x2="16" y1="12" y2="12" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-plus__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <path className="la-badge-plus__fx-tick" pathLength={1} d="M20.7 3.3l1.7-1.7" />
      <path className="la-badge-plus__fx-tick" pathLength={1} d="M3.3 3.3 1.6 1.6" />
      <path className="la-badge-plus__fx-tick" pathLength={1} d="M20.7 20.7l1.7 1.7" />
      <path className="la-badge-plus__fx-tick" pathLength={1} d="M3.3 20.7l-1.7 1.7" />
    </svg>
  )
}

export default BadgePlusIcon
