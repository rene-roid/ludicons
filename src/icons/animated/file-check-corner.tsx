import { type SVGProps, useId } from 'react'

export interface FileCheckCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick draws back as ink closes in from the edges until the page is solid, it is flicked out in one
// stroke, and after a beat the page opens up again from the middle.
const css = `
.la-file-check-corner .la-file-check-corner__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-check-corner .la-file-check-corner__fx-ink { opacity: 0; }
.la-file-check-corner:hover .la-file-check-corner__hole, .la-file-check-corner.la-on .la-file-check-corner__hole { animation: la-file-check-corner-hole 1.05s both; }
.la-file-check-corner:hover .la-file-check-corner__fx-ink, .la-file-check-corner.la-on .la-file-check-corner__fx-ink { animation: la-file-check-corner-fx-ink 1.05s both; }
.la-file-check-corner:hover .la-file-check-corner__tick, .la-file-check-corner.la-on .la-file-check-corner__tick { animation: la-file-check-corner-tick 1.05s both; }
@keyframes la-file-check-corner-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20%, 69.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-file-check-corner-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.57%, 100% { opacity: 0; }
}
@keyframes la-file-check-corner-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 22.86% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.55; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.95%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-check-corner .la-file-check-corner__hole, .la-file-check-corner .la-file-check-corner__fx-ink, .la-file-check-corner .la-file-check-corner__tick { animation: none !important; } }
`

export function FileCheckCornerIcon({ size = 24, animate, className, ...props }: FileCheckCornerIconProps) {
  const id = `la-file-check-corner-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-file-check-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="m14 20 2 2 4-4" strokeWidth={5.6} />
            <path className="la-file-check-corner__hole" fill="#000" d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-file-check-corner__hole" fill="#fff" stroke="#fff" d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
        </mask>
      </defs>
      <path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-file-check-corner__fx-ink" fill="currentColor" stroke="none" d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
      </g>
      <path className="la-file-check-corner__tick" pathLength={1} d="m14 20 2 2 4-4" />
    </svg>
  )
}

export default FileCheckCornerIcon
