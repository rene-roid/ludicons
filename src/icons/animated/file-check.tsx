import { type SVGProps, useId } from 'react'

export interface FileCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: ink closes in from the edges until the page is solid, the check is ticked on it in white in one stroke,
// and after a beat the page opens up again from the middle.
const css = `
.la-file-check .la-file-check__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-file-check .la-file-check__fx-ink { opacity: 0; }
.la-file-check .la-file-check__fx-tick { opacity: 0; }
.la-file-check:hover .la-file-check__hole, .la-file-check.la-on .la-file-check__hole { animation: la-file-check-hole 1.05s both; }
.la-file-check:hover .la-file-check__fx-ink, .la-file-check.la-on .la-file-check__fx-ink { animation: la-file-check-fx-ink 1.05s both; }
.la-file-check:hover .la-file-check__fx-tick, .la-file-check.la-on .la-file-check__fx-tick { animation: la-file-check-fx-tick 1.05s both; }
@keyframes la-file-check-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20%, 69.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-file-check-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.57%, 100% { opacity: 0; }
}
@keyframes la-file-check-fx-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; opacity: 0; animation-timing-function: steps(1, end); }
  22.86% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44.76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-check .la-file-check__hole, .la-file-check .la-file-check__fx-ink, .la-file-check .la-file-check__fx-tick { animation: none !important; } }
`

export function FileCheckIcon({ size = 24, animate, className, ...props }: FileCheckIconProps) {
  const id = `la-file-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-file-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path className="la-file-check__fx-tick" pathLength={1} d="m9 15 2 2 4-4" />
            <path className="la-file-check__hole" fill="#000" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-file-check__hole" fill="#fff" stroke="#fff" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        </mask>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="m9 15 2 2 4-4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-file-check__fx-ink" fill="currentColor" stroke="none" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      </g>
    </svg>
  )
}

export default FileCheckIcon
