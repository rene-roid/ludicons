import { useId, type SVGProps } from 'react'

export interface FolderDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something lively inside: the folder pops open, the dot shoots out like a ball, hangs in the air, drops back in and the folder claps shut on it.
const css = `
.la-folder-dot { overflow: visible; }
.la-folder-dot__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-dot__fx-flap, .la-folder-dot__fx-back, .la-folder-dot__fx-inside { opacity: 0; }
.la-folder-dot__fx-inside-ball, .la-folder-dot__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-dot:hover .la-folder-dot__closed, .la-folder-dot.la-on .la-folder-dot__closed { animation: la-folder-dot-swap 1.05s steps(1, end) both; }
.la-folder-dot:hover .la-folder-dot__fx-back, .la-folder-dot.la-on .la-folder-dot__fx-back { animation: la-folder-dot-show 1.05s steps(1, end) both; }
.la-folder-dot:hover .la-folder-dot__fx-flap, .la-folder-dot.la-on .la-folder-dot__fx-flap { animation: la-folder-dot-flap 1.05s both; }
.la-folder-dot:hover .la-folder-dot__folder, .la-folder-dot.la-on .la-folder-dot__folder { animation: la-folder-dot-thud 1.05s both; }
.la-folder-dot:hover .la-folder-dot__fx-inside, .la-folder-dot.la-on .la-folder-dot__fx-inside { animation: la-folder-dot-inside 1.05s steps(1, end) both; }
.la-folder-dot:hover .la-folder-dot__fx-inside-ball, .la-folder-dot.la-on .la-folder-dot__fx-inside-ball { animation: la-folder-dot-toss 1.05s both; }
.la-folder-dot:hover .la-folder-dot__hole, .la-folder-dot.la-on .la-folder-dot__hole { animation: la-folder-dot-toss 1.05s both; }
@keyframes la-folder-dot-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-folder-dot-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-folder-dot-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 63% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.9% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; }
}
@keyframes la-folder-dot-thud {
  0%, 69% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-folder-dot-inside {
  0% { opacity: 0; }
  3% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-folder-dot-toss {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  33% { transform: translateY(-17px) scale(1.5); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-dot .la-folder-dot__closed, .la-folder-dot .la-folder-dot__fx-back, .la-folder-dot .la-folder-dot__fx-flap, .la-folder-dot .la-folder-dot__folder, .la-folder-dot .la-folder-dot__fx-inside, .la-folder-dot .la-folder-dot__fx-inside-ball, .la-folder-dot .la-folder-dot__hole { animation: none !important; } }
`

export function FolderDotIcon({ size = 24, animate, className, ...props }: FolderDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-dot-behind-${uid}`
  const holeId = `la-folder-dot-hole-${uid}`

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
      className={`la-folder-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <circle className="la-folder-dot__hole" cx="12" cy="13" r="3.4" fill="black" />
        </mask>
      </defs>
      <g className="la-folder-dot__folder">
        <g className="la-folder-dot__closed">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
          <circle cx="12" cy="13" r="1" />
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-dot__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <g className="la-folder-dot__fx-inside">
            <circle className="la-folder-dot__fx-inside-ball" cx="12" cy="13" r="1" />
          </g>
        </g>
        <path className="la-folder-dot__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderDotIcon
