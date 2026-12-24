import { type SVGProps, useId } from 'react'

export interface TriangleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Warning: ink closes in from the edge until the sign is solid, the stem of the exclamation mark comes down it in
// white, its dot lands under it, and the sign opens up again from the middle (as circle-exclamation-point).
const css = `
.la-triangle-exclamation-point .la-triangle-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 14.2px; }
.la-triangle-exclamation-point .la-triangle-exclamation-point__fx-dot { transform-box: view-box; transform-origin: 12px 17px; }
.la-triangle-exclamation-point .la-triangle-exclamation-point__fx-ink, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-stem, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-dot { opacity: 0; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__hole, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__hole { animation: la-triangle-exclamation-point-hole 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__fx-ink, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__fx-ink { animation: la-triangle-exclamation-point-ink 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__fx-stem, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__fx-stem { animation: la-triangle-exclamation-point-stem 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__fx-dot, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__fx-dot { animation: la-triangle-exclamation-point-dot 1.05s both; }
@keyframes la-triangle-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-triangle-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.1%, 100% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: -0.6364; }
}
@keyframes la-triangle-exclamation-point-dot {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.81% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.24%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-exclamation-point .la-triangle-exclamation-point__hole, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-ink, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-stem, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-dot { animation: none !important; } }
`

export function TriangleExclamationPointIcon({ size = 24, animate, className, ...props }: TriangleExclamationPointIconProps) {
  const id = `la-triangle-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-triangle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-triangle-exclamation-point__fx-stem" pathLength={1} d="M12 2v11" />
            <path className="la-triangle-exclamation-point__fx-dot" d="M12 17h.01" />
          </g>
          <path className="la-triangle-exclamation-point__hole" fill="#000" stroke="none" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-triangle-exclamation-point__fx-ink" fill="#000" stroke="none" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
          <path className="la-triangle-exclamation-point__hole" fill="#fff" stroke="none" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        </mask>
      </defs>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-triangle-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      </g>
    </svg>
  )
}

export default TriangleExclamationPointIcon
