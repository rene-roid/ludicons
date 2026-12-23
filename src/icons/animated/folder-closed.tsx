import { useId, type SVGProps } from 'react'

export interface FolderClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A peek inside: the front leans open, a page slides up out of it, drops back in, and the folder claps shut with a thud.
const css = `
.la-folder-closed__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-closed__fx-flap, .la-folder-closed__fx-back, .la-folder-closed__fx-page { opacity: 0; }
.la-folder-closed:hover .la-folder-closed__closed, .la-folder-closed.la-on .la-folder-closed__closed { animation: la-folder-closed-swap 1.05s steps(1, end) both; }
.la-folder-closed:hover .la-folder-closed__fx-back, .la-folder-closed.la-on .la-folder-closed__fx-back { animation: la-folder-closed-show 1.05s steps(1, end) both; }
.la-folder-closed:hover .la-folder-closed__fx-flap, .la-folder-closed.la-on .la-folder-closed__fx-flap { animation: la-folder-closed-flap 1.05s both; }
.la-folder-closed:hover .la-folder-closed__fx-page, .la-folder-closed.la-on .la-folder-closed__fx-page { animation: la-folder-closed-page 1.05s both, la-folder-closed-page-show 1.05s steps(1, end) both; }
.la-folder-closed:hover .la-folder-closed__hole, .la-folder-closed.la-on .la-folder-closed__hole { animation: la-folder-closed-page 1.05s both; }
.la-folder-closed:hover .la-folder-closed__folder, .la-folder-closed.la-on .la-folder-closed__folder { animation: la-folder-closed-thud 1.05s both; }
@keyframes la-folder-closed-swap {
  0% { opacity: 1; }
  2% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@keyframes la-folder-closed-show {
  0% { opacity: 0; }
  2% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-folder-closed-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.25); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translateX(1px) skewX(8deg) scaleY(1.25); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 61% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.9% { transform: translateX(1px) skewX(8deg) scaleY(1.25); opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.25); opacity: 0; }
}
@keyframes la-folder-closed-page {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateY(-10.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-folder-closed-page-show {
  0% { opacity: 0; }
  8% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-folder-closed-thud {
  0%, 67% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-closed .la-folder-closed__closed, .la-folder-closed .la-folder-closed__fx-back, .la-folder-closed .la-folder-closed__fx-flap, .la-folder-closed .la-folder-closed__fx-page, .la-folder-closed .la-folder-closed__hole, .la-folder-closed .la-folder-closed__folder { animation: none !important; } }
`

export function FolderClosedIcon({ size = 24, animate, className, ...props }: FolderClosedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-closed-behind-${uid}`
  const holeId = `la-folder-closed-hole-${uid}`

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
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="-14" width="24" height="38">
          <rect x="0" y="-14" width="24" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <rect className="la-folder-closed__hole" x="6.5" y="10" width="11" height="14" rx="3" fill="black" />
        </mask>
      </defs>
      <g className="la-folder-closed__folder">
        <g className="la-folder-closed__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <path d="M2 10h20" />
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-closed__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <rect className="la-folder-closed__fx-page" x="8.5" y="12" width="7" height="11" rx="1" />
        </g>
        <path className="la-folder-closed__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderClosedIcon
