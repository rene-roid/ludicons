import { type SVGProps, useId } from 'react'

export interface SquareCheckBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick is drawn back into its corner while ink closes in from the frame; on the solid box it is flicked
// out again in one stroke, white on the ink and black where it leaves the frame, and the box opens up again from the
// middle.
const css = `
.la-square-check-big .la-square-check-big__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-check-big .la-square-check-big__fx-ink { opacity: 0; }
.la-square-check-big:hover .la-square-check-big__hole, .la-square-check-big.la-on .la-square-check-big__hole { animation: la-square-check-big-hole 1.05s both; }
.la-square-check-big:hover .la-square-check-big__fx-ink, .la-square-check-big.la-on .la-square-check-big__fx-ink { animation: la-square-check-big-ink 1.05s both; }
.la-square-check-big:hover .la-square-check-big__tick, .la-square-check-big.la-on .la-square-check-big__tick { animation: la-square-check-big-tick 1.05s both; }
@keyframes la-square-check-big-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-square-check-big-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-square-check-big-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 24.76% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.68; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44.76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-check-big .la-square-check-big__hole, .la-square-check-big .la-square-check-big__fx-ink, .la-square-check-big .la-square-check-big__tick { animation: none !important; } }
`

export function SquareCheckBigIcon({ size = 24, animate, className, ...props }: SquareCheckBigIconProps) {
  const id = `la-square-check-big-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-check-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-square-check-big__tick" pathLength={1} d="m9 11 3 3L22 4" />
          </g>
          <rect className="la-square-check-big__hole" x="0.8" y="0.8" width="22.4" height="22.4" rx="3.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-check-big__fx-ink" x="2" y="2" width="20" height="20" rx="3" fill="#000" stroke="none" />
          <rect className="la-square-check-big__hole" x="0.8" y="0.8" width="22.4" height="22.4" rx="3.4" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-square-check-big__tick" pathLength={1} d="m9 11 3 3L22 4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-check-big__fx-ink" x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareCheckBigIcon
