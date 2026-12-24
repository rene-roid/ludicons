import { type SVGProps, useId } from 'react'

export interface FolderClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the front of the folder leans forward, a page rises from behind it and sinks back in, and the front leans
// up again until its top edge is the line across the folder.
const css = `
.la-folder-closed .la-folder-closed__fx-back, .la-folder-closed .la-folder-closed__fx-stub, .la-folder-closed .la-folder-closed__fx-flap, .la-folder-closed .la-folder-closed__fx-page { opacity: 0; }
.la-folder-closed .la-folder-closed__fx-flap { transform-box: view-box; transform-origin: 0px 20px; }
.la-folder-closed:hover .la-folder-closed__closed, .la-folder-closed.la-on .la-folder-closed__closed { animation: la-folder-closed-closed 1s both; }
.la-folder-closed:hover .la-folder-closed__fx-back, .la-folder-closed.la-on .la-folder-closed__fx-back { animation: la-folder-closed-back 1s both; }
.la-folder-closed:hover .la-folder-closed__fx-stub, .la-folder-closed.la-on .la-folder-closed__fx-stub { animation: la-folder-closed-stub 1s both; }
.la-folder-closed:hover .la-folder-closed__fx-flap, .la-folder-closed.la-on .la-folder-closed__fx-flap { animation: la-folder-closed-flap 1s both; }
.la-folder-closed:hover .la-folder-closed__fx-page, .la-folder-closed.la-on .la-folder-closed__fx-page { animation: la-folder-closed-page 1s both; }
.la-folder-closed:hover .la-folder-closed__hole, .la-folder-closed.la-on .la-folder-closed__hole { animation: la-folder-closed-hole 1s both; }
@keyframes la-folder-closed-closed {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 1; }
}
@keyframes la-folder-closed-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-folder-closed-stub {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 69% { opacity: 1; transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-closed-flap {
  0% { opacity: 0; x: 2px; y: 10px; width: 20px; height: 10px; transform: skewX(0deg); stroke-dasharray: 0.84 0.16; stroke-dashoffset: 0.08; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; x: 2px; y: 10px; width: 20px; height: 10px; transform: skewX(0deg); stroke-dasharray: 0.84 0.16; stroke-dashoffset: 0.08; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 69% { opacity: 1; x: 5px; y: 11.5px; width: 14.7px; height: 8.5px; transform: skewX(-16deg); stroke-dasharray: 0.84 0.16; stroke-dashoffset: 0.12; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; x: 2px; y: 10px; width: 20px; height: 10px; transform: skewX(0deg); stroke-dasharray: 0.84 0.16; stroke-dashoffset: 0.08; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; x: 2px; y: 10px; width: 20px; height: 10px; transform: skewX(0deg); stroke-dasharray: 0.84 0.16; stroke-dashoffset: 0.08; }
}
@keyframes la-folder-closed-page {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  40%, 51% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-closed-hole {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  40%, 51% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-closed .la-folder-closed__closed, .la-folder-closed .la-folder-closed__fx-back, .la-folder-closed .la-folder-closed__fx-stub, .la-folder-closed .la-folder-closed__fx-flap, .la-folder-closed .la-folder-closed__fx-page, .la-folder-closed .la-folder-closed__hole { animation: none !important; } }
`

export function FolderClosedIcon({ size = 24, animate, className, ...props }: FolderClosedIconProps) {
  const id = `la-folder-closed-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-closed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="10.6" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-folder-closed__hole" x="7.9" y="11.4" width="9.2" height="12" rx="2.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-folder-closed__closed">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <path d="M2 10h20" />
      </g>
      <g mask={`url(#${id}-back)`}>
        <path className="la-folder-closed__fx-back" d="M12 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.67.9l.81 1.2a2 2 0 0 0 1.69.9H18" />
      </g>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-folder-closed__fx-stub" d="M18 6h2a2 2 0 0 1 2 2v3" />
        <rect className="la-folder-closed__fx-page" x="9.5" y="13" width="6" height="9" rx="1" />
      </g>
      <rect className="la-folder-closed__fx-flap" pathLength={1} x="2" y="6" width="20" height="14" rx="2" />
    </svg>
  )
}

export default FolderClosedIcon
