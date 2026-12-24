import { type SVGProps, useId } from 'react'

export interface FolderXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the X draws back into its corners and is struck again with two strokes, and from where they cross ink
// floods the whole folder solid with the X left white in it; then the ink clears again from the same point.
const css = `
.la-folder-x .la-folder-x__fx-flood, .la-folder-x .la-folder-x__fx-clear { transform: scale(0); transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-x .la-folder-x__fx-sheet { opacity: 0; }
.la-folder-x:hover .la-folder-x__cut-1, .la-folder-x.la-on .la-folder-x__cut-1 { animation: la-folder-x-cut-1 1.05s both; }
.la-folder-x:hover .la-folder-x__cut-2, .la-folder-x.la-on .la-folder-x__cut-2 { animation: la-folder-x-cut-2 1.05s both; }
.la-folder-x:hover .la-folder-x__fx-flood, .la-folder-x.la-on .la-folder-x__fx-flood { animation: la-folder-x-flood 1.05s both; }
.la-folder-x:hover .la-folder-x__fx-clear, .la-folder-x.la-on .la-folder-x__fx-clear { animation: la-folder-x-clear 1.05s both; }
.la-folder-x:hover .la-folder-x__fx-sheet, .la-folder-x.la-on .la-folder-x__fx-sheet { animation: la-folder-x-sheet 1.05s both; }
@keyframes la-folder-x-cut-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29%, 17.62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-folder-x-cut-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1%, 29.05% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  39.52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-folder-x-flood {
  0%, 36.19% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  58.1% { transform: none; animation-timing-function: steps(1, end); }
  93.81%, 100% { transform: scale(0); }
}
@keyframes la-folder-x-clear {
  0%, 65.71% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.33% { transform: none; animation-timing-function: steps(1, end); }
  93.81%, 100% { transform: scale(0); }
}
@keyframes la-folder-x-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.19% { opacity: 1; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-x .la-folder-x__cut-1, .la-folder-x .la-folder-x__cut-2, .la-folder-x .la-folder-x__fx-flood, .la-folder-x .la-folder-x__fx-clear, .la-folder-x .la-folder-x__fx-sheet { animation: none !important; } }
`

export function FolderXIcon({ size = 24, animate, className, ...props }: FolderXIconProps) {
  const id = `la-folder-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-folder-x__fx-flood" cx="12" cy="13" r="15" fill="#fff" stroke="none" />
          <circle className="la-folder-x__fx-clear" cx="12" cy="13" r="15" fill="#000" stroke="none" />
          <path className="la-folder-x__cut-1" pathLength={1} stroke="#000" d="m9.5 10.5 5 5" />
          <path className="la-folder-x__cut-2" pathLength={1} stroke="#000" d="m14.5 10.5-5 5" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-folder-x__fx-flood" cx="12" cy="13" r="15" fill="#000" stroke="none" />
          <circle className="la-folder-x__fx-clear" cx="12" cy="13" r="15" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-folder-x__cut-1" pathLength={1} d="m9.5 10.5 5 5" />
        <path className="la-folder-x__cut-2" pathLength={1} d="m14.5 10.5-5 5" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-folder-x__fx-sheet" fill="currentColor" stroke="none" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </g>
    </svg>
  )
}

export default FolderXIcon
