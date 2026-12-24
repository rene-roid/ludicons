import type { SVGProps } from 'react'

export interface FolderRootIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The root of everything: the dot swells solid and from it a bold line runs down to the base and out both ways, all
// round the folder, until the two ends meet at the top; then it runs out and the dot is itself again.
const css = `
.la-folder-root__dot { transform-box: view-box; transform-origin: 12px 13px; fill: transparent; }
.la-folder-root__fx-line { opacity: 0; }
.la-folder-root:hover .la-folder-root__dot, .la-folder-root.la-on .la-folder-root__dot { animation: la-folder-root-dot .95s both; }
.la-folder-root:hover .la-folder-root__fx-line, .la-folder-root.la-on .la-folder-root__fx-line { animation: la-folder-root-fx-line .95s both, la-folder-root-fx-line-show .95s steps(1, end) both; }
@keyframes la-folder-root-dot {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.211% { transform: scale(1.1); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.789%, 58.947% { transform: scale(1.4); fill: currentColor; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82.105% { transform: scale(1.05); fill: currentColor; animation-timing-function: linear; }
  86.316%, 100% { transform: none; fill: transparent; }
}
@keyframes la-folder-root-fx-line {
  0%, 11.579% { stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  48.421%, 58.947% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92.632%, 100% { stroke-dasharray: .09 3; stroke-dashoffset: -.96; }
}
@keyframes la-folder-root-fx-line-show {
  0% { opacity: 0; }
  11.579% { opacity: 1; }
  92.632%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-root .la-folder-root__dot, .la-folder-root .la-folder-root__fx-line { animation: none !important; } }
`

export function FolderRootIcon({ size = 24, animate, className, ...props }: FolderRootIconProps) {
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
      className={`la-folder-root${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <path d="M12 15v5" />
      <path className="la-folder-root__fx-line" pathLength={1} strokeWidth="4" d="M12 15v5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9" />
      <path className="la-folder-root__fx-line" pathLength={1} strokeWidth="4" d="M12 15v5h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93" />
      <circle className="la-folder-root__dot" cx="12" cy="13" r="2" />
    </svg>
  )
}

export default FolderRootIcon
