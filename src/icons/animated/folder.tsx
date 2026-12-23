import { useId, type SVGProps } from 'react'

export interface FolderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filed: the front leans open, a page drops in from above and disappears behind it, and the folder claps shut with a thud.
const css = `
.la-folder { overflow: visible; }
.la-folder__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder__fx-flap, .la-folder__fx-back, .la-folder__fx-page { opacity: 0; }
.la-folder:hover .la-folder__closed, .la-folder.la-on .la-folder__closed { animation: la-folder-swap 1.05s steps(1, end) both; }
.la-folder:hover .la-folder__fx-back, .la-folder.la-on .la-folder__fx-back { animation: la-folder-show 1.05s steps(1, end) both; }
.la-folder:hover .la-folder__fx-flap, .la-folder.la-on .la-folder__fx-flap { animation: la-folder-flap 1.05s both; }
.la-folder:hover .la-folder__fx-page, .la-folder.la-on .la-folder__fx-page { animation: la-folder-page 1.05s both, la-folder-page-show 1.05s steps(1, end) both; }
.la-folder:hover .la-folder__hole, .la-folder.la-on .la-folder__hole { animation: la-folder-page 1.05s both; }
.la-folder:hover .la-folder__folder, .la-folder.la-on .la-folder__folder { animation: la-folder-thud 1.05s both; }
@keyframes la-folder-swap {
  0% { opacity: 1; }
  2% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@keyframes la-folder-show {
  0% { opacity: 0; }
  2% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-folder-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.75); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translateX(1px) skewX(8deg) scaleY(1.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 61% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.9% { transform: translateX(1px) skewX(8deg) scaleY(1.75); opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.75); opacity: 0; }
}
@keyframes la-folder-page {
  0%, 11% { transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, .15, .9, .7); }
  52%, 100% { transform: none; }
}
@keyframes la-folder-page-show {
  0% { opacity: 0; }
  11% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-folder-thud {
  0%, 67% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder .la-folder__closed, .la-folder .la-folder__fx-back, .la-folder .la-folder__fx-flap, .la-folder .la-folder__fx-page, .la-folder .la-folder__hole, .la-folder .la-folder__folder { animation: none !important; } }
`

export function FolderIcon({ size = 24, animate, className, ...props }: FolderIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-behind-${uid}`
  const holeId = `la-folder-hole-${uid}`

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
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="-14" width="24" height="38">
          <rect x="0" y="-14" width="24" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <rect className="la-folder__hole" x="6.5" y="10" width="11" height="14" rx="3" fill="black" />
        </mask>
      </defs>
      <g className="la-folder__folder">
        <g className="la-folder__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <rect className="la-folder__fx-page" x="8.5" y="12" width="7" height="9" rx="1" />
        </g>
        <path className="la-folder__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderIcon
