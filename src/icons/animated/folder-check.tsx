import { type SVGProps, useId } from 'react'

export interface FolderCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All done: the check is drawn back and flicked out, and from its corner ink floods the whole folder solid with the
// check left white in it; then the ink clears again from the same point.
const css = `
.la-folder-check .la-folder-check__fx-flood, .la-folder-check .la-folder-check__fx-clear { transform: scale(0); transform-box: view-box; transform-origin: 11px 15px; }
.la-folder-check .la-folder-check__fx-sheet { opacity: 0; }
.la-folder-check:hover .la-folder-check__cut-1, .la-folder-check.la-on .la-folder-check__cut-1 { animation: la-folder-check-cut-1 1.05s both; }
.la-folder-check:hover .la-folder-check__fx-flood, .la-folder-check.la-on .la-folder-check__fx-flood { animation: la-folder-check-flood 1.05s both; }
.la-folder-check:hover .la-folder-check__fx-clear, .la-folder-check.la-on .la-folder-check__fx-clear { animation: la-folder-check-clear 1.05s both; }
.la-folder-check:hover .la-folder-check__fx-sheet, .la-folder-check.la-on .la-folder-check__fx-sheet { animation: la-folder-check-sheet 1.05s both; }
@keyframes la-folder-check-cut-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29%, 17.62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-folder-check-flood {
  0%, 23.81% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  45.71% { transform: none; animation-timing-function: steps(1, end); }
  93.81%, 100% { transform: scale(0); }
}
@keyframes la-folder-check-clear {
  0%, 65.71% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.33% { transform: none; animation-timing-function: steps(1, end); }
  93.81%, 100% { transform: scale(0); }
}
@keyframes la-folder-check-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.81% { opacity: 1; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-check .la-folder-check__cut-1, .la-folder-check .la-folder-check__fx-flood, .la-folder-check .la-folder-check__fx-clear, .la-folder-check .la-folder-check__fx-sheet { animation: none !important; } }
`

export function FolderCheckIcon({ size = 24, animate, className, ...props }: FolderCheckIconProps) {
  const id = `la-folder-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-folder-check__fx-flood" cx="11" cy="15" r="15" fill="#fff" stroke="none" />
          <circle className="la-folder-check__fx-clear" cx="11" cy="15" r="15" fill="#000" stroke="none" />
          <path className="la-folder-check__cut-1" pathLength={1} stroke="#000" d="m9 13 2 2 4-4" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-folder-check__fx-flood" cx="11" cy="15" r="15" fill="#000" stroke="none" />
          <circle className="la-folder-check__fx-clear" cx="11" cy="15" r="15" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-folder-check__cut-1" pathLength={1} d="m9 13 2 2 4-4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-folder-check__fx-sheet" fill="currentColor" stroke="none" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </g>
    </svg>
  )
}

export default FolderCheckIcon
