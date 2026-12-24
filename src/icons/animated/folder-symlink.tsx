import type { SVGProps } from 'react'

export interface FolderSymlinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is only a pointer: the arrow draws back along its own line, shoots forward, and where it hits, the real folder appears, small and solid; one more prod, that one there, makes it hop, and it is gone again.
const css = `
.la-folder-symlink__fx-real { transform-box: view-box; transform-origin: 14px 13px; opacity: 0; }
.la-folder-symlink:hover .la-folder-symlink__line, .la-folder-symlink.la-on .la-folder-symlink__line { animation: la-folder-symlink-line 1.1s both; }
.la-folder-symlink:hover .la-folder-symlink__head, .la-folder-symlink.la-on .la-folder-symlink__head { animation: la-folder-symlink-head 1.1s both; }
.la-folder-symlink:hover .la-folder-symlink__fx-real, .la-folder-symlink.la-on .la-folder-symlink__fx-real { animation: la-folder-symlink-real 1.1s both; }
@keyframes la-folder-symlink-line {
  0% { stroke-dasharray: 73.3 90; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 26% { stroke-dasharray: 69.7 90; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  36% { stroke-dasharray: 73.3 90; animation-timing-function: steps(1, end); }
  50% { stroke-dasharray: 73.3 90; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  57% { stroke-dasharray: 70.9 90; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { stroke-dasharray: 73.3 90; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 73.3 90; }
}
@keyframes la-folder-symlink-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 26% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  36% { transform: none; animation-timing-function: steps(1, end); }
  50% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  57% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-folder-symlink-real {
  0% { transform: scale(.2); opacity: 0; animation-timing-function: steps(1, end); }
  35% { transform: scale(.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 62% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(-2px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 84% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  93% { transform: scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: scale(.2); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-symlink .la-folder-symlink__line, .la-folder-symlink .la-folder-symlink__head, .la-folder-symlink .la-folder-symlink__fx-real { animation: none !important; } }
`

export function FolderSymlinkIcon({ size = 24, animate, className, ...props }: FolderSymlinkIconProps) {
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
      className={`la-folder-symlink${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-folder-symlink__line" d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
      <path className="la-folder-symlink__head" d="m8 16 3-3-3-3" />
      <path className="la-folder-symlink__fx-real" d="M14.4 11.2a.8.8 0 0 1 .8-.8h1.2l.9 1.1h1.5a.8.8 0 0 1 .8.8v2.5a.8.8 0 0 1-.8.8h-3.6a.8.8 0 0 1-.8-.8z" fill="currentColor" strokeWidth={1.4} />
    </svg>
  )
}

export default FolderSymlinkIcon
