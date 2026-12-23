import type { SVGProps } from 'react'

export interface FolderBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Marked: the ribbon hanging from the top edge is tugged down long (the __fx lines keep it attached), held, and let go to slide back up.
const css = `
.la-folder-bookmark__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-bookmark__fx-sides { opacity: 0; }
.la-folder-bookmark__hang { transform-box: view-box; transform-origin: 15px 6px; }
.la-folder-bookmark:hover .la-folder-bookmark__folder, .la-folder-bookmark.la-on .la-folder-bookmark__folder { animation: la-folder-bookmark-hop .42s both; }
.la-folder-bookmark:hover .la-folder-bookmark__ribbon, .la-folder-bookmark.la-on .la-folder-bookmark__ribbon { animation: la-folder-bookmark-tug 1s both; }
.la-folder-bookmark:hover .la-folder-bookmark__hang, .la-folder-bookmark.la-on .la-folder-bookmark__hang { animation: la-folder-bookmark-lean 1s both; }
.la-folder-bookmark:hover .la-folder-bookmark__fx-sides, .la-folder-bookmark.la-on .la-folder-bookmark__fx-sides { animation: la-folder-bookmark-sides 1s steps(1, end) both; }
@keyframes la-folder-bookmark-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-bookmark-tug {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 54% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-folder-bookmark-lean {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 54% { transform: skewX(-12deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-folder-bookmark-sides {
  0% { opacity: 0; }
  24% { opacity: 1; }
  83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-bookmark .la-folder-bookmark__folder, .la-folder-bookmark .la-folder-bookmark__ribbon, .la-folder-bookmark .la-folder-bookmark__hang, .la-folder-bookmark .la-folder-bookmark__fx-sides { animation: none !important; } }
`

export function FolderBookmarkIcon({ size = 24, animate, className, ...props }: FolderBookmarkIconProps) {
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
      className={`la-folder-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-bookmark__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
        <g className="la-folder-bookmark__hang">
          <path className="la-folder-bookmark__ribbon" d="M12 6v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V6" />
          <path className="la-folder-bookmark__fx-sides" d="M12 6v4M18 6v4" />
        </g>
      </g>
    </svg>
  )
}

export default FolderBookmarkIcon
