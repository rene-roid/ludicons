import { type SVGProps, useId } from 'react'

export interface FolderGitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Committed: the line is drawn in from both sides into the commit, which closes up solid; it holds for a beat, then
// the line runs out again to both sides and the commit opens up.
const css = `
.la-folder-git .la-folder-git__fx-ink { opacity: 0; }
.la-folder-git .la-folder-git__hollow { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-git:hover .la-folder-git__left, .la-folder-git.la-on .la-folder-git__left { animation: la-folder-git-left 0.95s both; }
.la-folder-git:hover .la-folder-git__right, .la-folder-git.la-on .la-folder-git__right { animation: la-folder-git-right 0.95s both; }
.la-folder-git:hover .la-folder-git__ring, .la-folder-git.la-on .la-folder-git__ring { animation: la-folder-git-ring 0.95s both; }
.la-folder-git:hover .la-folder-git__hollow, .la-folder-git.la-on .la-folder-git__hollow { animation: la-folder-git-hollow 0.95s both; }
.la-folder-git:hover .la-folder-git__fx-ink, .la-folder-git.la-on .la-folder-git__fx-ink { animation: la-folder-git-ink 0.95s both; }
@keyframes la-folder-git-left {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  24.21%, 44.21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-folder-git-right {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  24.21%, 44.21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-folder-git-ring {
  0%, 21.05% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74%, 45.26% { stroke-width: 5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.11%, 100% { stroke-width: 2px; }
}
@keyframes la-folder-git-hollow {
  0%, 11.58% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.53%, 52.63% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68%, 100% { transform: none; }
}
@keyframes la-folder-git-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.21%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-git .la-folder-git__left, .la-folder-git .la-folder-git__right, .la-folder-git .la-folder-git__ring, .la-folder-git .la-folder-git__hollow, .la-folder-git .la-folder-git__fx-ink { animation: none !important; } }
`

export function FolderGitIcon({ size = 24, animate, className, ...props }: FolderGitIconProps) {
  const id = `la-folder-git-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-folder-git__hollow" cx="12" cy="13" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-folder-git__ring" cx="12" cy="13" r="2" />
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <path className="la-folder-git__right" pathLength={1} d="M14 13h3" />
      <path className="la-folder-git__left" pathLength={1} d="M7 13h3" />
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-folder-git__fx-ink" cx="12" cy="13" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default FolderGitIcon
