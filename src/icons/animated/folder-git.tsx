import { useId, type SVGProps } from 'react'

export interface FolderGitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// git log: the commit turns upright, the folder opens and its history is pulled up out of it, commit after commit on the line, then drops back in and the folder claps shut.
const css = `
.la-folder-git { overflow: visible; }
.la-folder-git__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-git__fx-flap, .la-folder-git__fx-back, .la-folder-git__fx-inside { opacity: 0; }
.la-folder-git__commit { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-git:hover .la-folder-git__closed, .la-folder-git.la-on .la-folder-git__closed { animation: la-folder-git-swap 1.2s steps(1, end) both; }
.la-folder-git:hover .la-folder-git__fx-back, .la-folder-git.la-on .la-folder-git__fx-back { animation: la-folder-git-show 1.2s steps(1, end) both; }
.la-folder-git:hover .la-folder-git__fx-flap, .la-folder-git.la-on .la-folder-git__fx-flap { animation: la-folder-git-flap 1.2s both; }
.la-folder-git:hover .la-folder-git__folder, .la-folder-git.la-on .la-folder-git__folder { animation: la-folder-git-thud 1.2s both; }
.la-folder-git:hover .la-folder-git__fx-inside, .la-folder-git.la-on .la-folder-git__fx-inside { animation: la-folder-git-inside 1.2s steps(1, end) both; }
.la-folder-git:hover .la-folder-git__commit, .la-folder-git.la-on .la-folder-git__commit { animation: la-folder-git-turn 1.2s both; }
.la-folder-git:hover .la-folder-git__fx-inside-log, .la-folder-git.la-on .la-folder-git__fx-inside-log { animation: la-folder-git-log 1.2s both; }
.la-folder-git:hover .la-folder-git__hole, .la-folder-git.la-on .la-folder-git__hole { animation: la-folder-git-log 1.2s both; }
@keyframes la-folder-git-swap {
  0% { opacity: 1; }
  16% { opacity: 0; }
  72%, 100% { opacity: 1; }
}
@keyframes la-folder-git-show {
  0% { opacity: 0; }
  16% { opacity: 1; }
  72%, 100% { opacity: 0; }
}
@keyframes la-folder-git-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  16% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 65% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.9% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; }
}
@keyframes la-folder-git-thud {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-folder-git-inside {
  0% { opacity: 0; }
  16% { opacity: 1; }
  72%, 100% { opacity: 0; }
}
@keyframes la-folder-git-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 72% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  93% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  94%, 100% { transform: none; }
}
@keyframes la-folder-git-log {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  43%, 50% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-git .la-folder-git__closed, .la-folder-git .la-folder-git__fx-back, .la-folder-git .la-folder-git__fx-flap, .la-folder-git .la-folder-git__folder, .la-folder-git .la-folder-git__fx-inside, .la-folder-git .la-folder-git__commit, .la-folder-git .la-folder-git__fx-inside-log, .la-folder-git .la-folder-git__hole { animation: none !important; } }
`

export function FolderGitIcon({ size = 24, animate, className, ...props }: FolderGitIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-git-behind-${uid}`
  const holeId = `la-folder-git-hole-${uid}`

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
      className={`la-folder-git${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-git__hole" fill="black">
          <rect x="7.6" y="8" width="8.8" height="22" />
          <circle cx="12" cy="13" r="4.4" />
          <circle cx="12" cy="21" r="4.4" />
          </g>
        </mask>
      </defs>
      <g className="la-folder-git__folder">
        <g className="la-folder-git__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <g className="la-folder-git__commit">
            <circle cx="12" cy="13" r="2" />
            <path d="M14 13h3" />
            <path d="M7 13h3" />
          </g>
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-git__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <g className="la-folder-git__fx-inside">
            <g className="la-folder-git__fx-inside-log">
              <circle className="la-folder-git__fx-inside-ring" cx="12" cy="13" r="2" />
              <circle className="la-folder-git__fx-inside-ring" cx="12" cy="21" r="2" />
              <path className="la-folder-git__fx-inside-line" d="M12 8v3M12 15v4M12 23v4" />
            </g>
          </g>
        </g>
        <path className="la-folder-git__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderGitIcon
