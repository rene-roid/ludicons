import { useId, type SVGProps } from 'react'

export interface BadgeMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// On this one a plus is cut into it, and its upright folds down flat into the bar: one less. (badge-plus is the reverse.)
const css = `
.la-badge-minus .la-badge-minus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-minus .la-badge-minus__fx-ink { opacity: 0; }
.la-badge-minus .la-badge-minus__fx-bar, .la-badge-minus .la-badge-minus__fx-upright { opacity: 0; }
.la-badge-minus .la-badge-minus__fx-upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-minus:hover .la-badge-minus__hole, .la-badge-minus.la-on .la-badge-minus__hole { animation: la-badge-minus-hole 1.3s both; }
.la-badge-minus:hover .la-badge-minus__fx-ink, .la-badge-minus.la-on .la-badge-minus__fx-ink { animation: la-badge-minus-ink 1.3s both; }
.la-badge-minus:hover .la-badge-minus__fx-bar, .la-badge-minus.la-on .la-badge-minus__fx-bar { animation: la-badge-minus-bar 1.3s both; }
.la-badge-minus:hover .la-badge-minus__fx-upright, .la-badge-minus.la-on .la-badge-minus__fx-upright { animation: la-badge-minus-upright 1.3s both; }
@keyframes la-badge-minus-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-minus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-minus-bar {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-minus-upright {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; transform: none; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: linear; }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(90deg); animation-timing-function: steps(1, end); }
  60.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(90deg); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(90deg); }
}
@media (prefers-reduced-motion: reduce) { .la-badge-minus .la-badge-minus__hole, .la-badge-minus .la-badge-minus__fx-ink, .la-badge-minus .la-badge-minus__fx-bar, .la-badge-minus .la-badge-minus__fx-upright { animation: none !important; } }
`

export function BadgeMinusIcon({ size = 24, animate, className, ...props }: BadgeMinusIconProps) {
  const id = `la-badge-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-minus__fx-bar" pathLength={1} d="M8 12h8" />
            <path className="la-badge-minus__fx-upright" pathLength={1} d="M12 8v8" />
            <path className="la-badge-minus__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-minus__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="8" x2="16" y1="12" y2="12" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-minus__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeMinusIcon
