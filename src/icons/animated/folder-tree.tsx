import type { SVGProps } from 'react'

export interface FolderTreeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tree grows: the folders fold into their branches and the trunk draws in to a shoot; then it grows down, puts out one branch and then the other, and at the end of each a folder ripens, solid as a fruit.
const css = `
.la-folder-tree__top { transform-box: view-box; transform-origin: 9px 7px; }
.la-folder-tree__bottom { transform-box: view-box; transform-origin: 9px 18px; }
.la-folder-tree:hover .la-folder-tree__top, .la-folder-tree.la-on .la-folder-tree__top { animation: la-folder-tree-top 1.2s both; }
.la-folder-tree:hover .la-folder-tree__bottom, .la-folder-tree.la-on .la-folder-tree__bottom { animation: la-folder-tree-bottom 1.2s both; }
.la-folder-tree:hover .la-folder-tree__trunk, .la-folder-tree.la-on .la-folder-tree__trunk { animation: la-folder-tree-trunk 1.2s both; }
.la-folder-tree:hover .la-folder-tree__branch, .la-folder-tree.la-on .la-folder-tree__branch { animation: la-folder-tree-branch 1.2s both; }
@keyframes la-folder-tree-top {
  0%, 4% { transform: none; opacity: 1; fill: transparent; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15% { transform: scale(.12); opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  15.1% { transform: scale(.12); opacity: 0; fill: currentColor; animation-timing-function: steps(1, end); }
  46% { transform: scale(.12); opacity: 1; fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 88% { transform: none; opacity: 1; fill: currentColor; animation-timing-function: ease-out; }
  100% { transform: none; opacity: 1; fill: transparent; }
}
@keyframes la-folder-tree-bottom {
  0% { transform: none; opacity: 1; fill: transparent; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11% { transform: scale(.12); opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  11.1% { transform: scale(.12); opacity: 0; fill: currentColor; animation-timing-function: steps(1, end); }
  66% { transform: scale(.12); opacity: 1; fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 88% { transform: none; opacity: 1; fill: currentColor; animation-timing-function: ease-out; }
  100% { transform: none; opacity: 1; fill: transparent; }
}
@keyframes la-folder-tree-trunk {
  0%, 9% { stroke-dasharray: 20 40; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  24% { stroke-dasharray: 5 40; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  64%, 100% { stroke-dasharray: 20 40; }
}
@keyframes la-folder-tree-branch {
  0%, 13% { stroke-dasharray: 6.5 40; opacity: 1; animation-timing-function: ease-in; }
  20% { stroke-dasharray: 0.5 40; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 0.5 40; opacity: 0; animation-timing-function: steps(1, end); }
  32% { stroke-dasharray: 0.5 40; opacity: 1; animation-timing-function: ease-out; }
  46%, 100% { stroke-dasharray: 6.5 40; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-tree .la-folder-tree__top, .la-folder-tree .la-folder-tree__bottom, .la-folder-tree .la-folder-tree__trunk, .la-folder-tree .la-folder-tree__branch { animation: none !important; } }
`

export function FolderTreeIcon({ size = 24, animate, className, ...props }: FolderTreeIconProps) {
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
      className={`la-folder-tree${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-folder-tree__branch" d="M3 5a2 2 0 0 0 2 2h3" />
      <path className="la-folder-tree__trunk" d="M3 3v13a2 2 0 0 0 2 2h3" />
      <path className="la-folder-tree__top" d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
      <path className="la-folder-tree__bottom" d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
    </svg>
  )
}

export default FolderTreeIcon
