import { type SVGProps, useId } from 'react'

export interface FolderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the front of the folder leans forward, a page rises from behind it and sinks back in, and the front leans
// up again until it is one with the outline. The front is a rect whose size, slant and visible stretch are animated,
// so it closes exactly onto the drawing.
const css = `
.la-folder .la-folder__fx-back, .la-folder .la-folder__fx-stub, .la-folder .la-folder__fx-flap, .la-folder .la-folder__fx-page { opacity: 0; }
.la-folder .la-folder__fx-flap { transform-box: view-box; transform-origin: 0px 20px; }
.la-folder:hover .la-folder__closed, .la-folder.la-on .la-folder__closed { animation: la-folder-closed 1s both; }
.la-folder:hover .la-folder__fx-back, .la-folder.la-on .la-folder__fx-back { animation: la-folder-back 1s both; }
.la-folder:hover .la-folder__fx-stub, .la-folder.la-on .la-folder__fx-stub { animation: la-folder-stub 1s both; }
.la-folder:hover .la-folder__fx-flap, .la-folder.la-on .la-folder__fx-flap { animation: la-folder-flap 1s both; }
.la-folder:hover .la-folder__fx-page, .la-folder.la-on .la-folder__fx-page { animation: la-folder-page 1s both; }
.la-folder:hover .la-folder__hole, .la-folder.la-on .la-folder__hole { animation: la-folder-hole 1s both; }
@keyframes la-folder-closed {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 1; }
}
@keyframes la-folder-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-folder-stub {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 69% { opacity: 1; transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-flap {
  0% { opacity: 0; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.66 0.34; stroke-dashoffset: -0.14; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.66 0.34; stroke-dashoffset: -0.14; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 69% { opacity: 1; x: 5px; y: 10px; width: 14.5px; height: 10px; transform: skewX(-14.4deg); stroke-dasharray: 0.83 0.17; stroke-dashoffset: 0.13; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.66 0.34; stroke-dashoffset: -0.14; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.66 0.34; stroke-dashoffset: -0.14; }
}
@keyframes la-folder-page {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  40%, 51% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-hole {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  40%, 51% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder .la-folder__closed, .la-folder .la-folder__fx-back, .la-folder .la-folder__fx-stub, .la-folder .la-folder__fx-flap, .la-folder .la-folder__fx-page, .la-folder .la-folder__hole { animation: none !important; } }
`

export function FolderIcon({ size = 24, animate, className, ...props }: FolderIconProps) {
  const id = `la-folder-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="10.6" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-folder__hole" x="7.9" y="11.4" width="9.2" height="12" rx="2.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-folder__closed">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </g>
      <g mask={`url(#${id}-back)`}>
        <path className="la-folder__fx-back" d="M12 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.67.9l.81 1.2a2 2 0 0 0 1.69.9H18" />
      </g>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-folder__fx-stub" d="M18 6h2a2 2 0 0 1 2 2v3" />
        <rect className="la-folder__fx-page" x="9.5" y="13" width="6" height="9" rx="1" />
      </g>
      <rect className="la-folder__fx-flap" pathLength={1} x="2" y="6" width="20" height="14" rx="2" />
    </svg>
  )
}

export default FolderIcon
