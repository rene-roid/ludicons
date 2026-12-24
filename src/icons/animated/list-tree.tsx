import type { SVGProps } from 'react'

export interface ListTreeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tree grows: the root is pressed and the whole tree folds up into it, leaves first, then the twigs, down to a
// stub of the trunk; then the trunk grows down again, a branch buds from its side and puts out its row, and the tip
// bends round and puts out the last one.
const css = `
.la-list-tree:hover .la-list-tree__root, .la-list-tree.la-on .la-list-tree__root { animation: la-list-tree-root 1.14s both; }
.la-list-tree:hover .la-list-tree__row-2, .la-list-tree.la-on .la-list-tree__row-2 { animation: la-list-tree-row-2 1.14s both; }
.la-list-tree:hover .la-list-tree__row-3, .la-list-tree.la-on .la-list-tree__row-3 { animation: la-list-tree-row-3 1.14s both; }
.la-list-tree:hover .la-list-tree__twig, .la-list-tree.la-on .la-list-tree__twig { animation: la-list-tree-twig 1.14s both; }
.la-list-tree:hover .la-list-tree__trunk, .la-list-tree.la-on .la-list-tree__trunk { animation: la-list-tree-trunk 1.14s both; }
@keyframes la-list-tree-root {
  0% { transform: none; animation-timing-function: ease-out; }
  7.02% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.18%, 100% { transform: none; }
}
@keyframes la-list-tree-row-2 {
  0%, 6.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  16.93% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  53.51% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  74.56%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-tree-row-3 {
  0%, 4.39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  15.18% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  68.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  91.23%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-tree-twig {
  0%, 14.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.05% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  21.32% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  46.49% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: ease-in; }
  55.26%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-tree-trunk {
  0%, 13.16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  32.46%, 38.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  69.3%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-tree .la-list-tree__root, .la-list-tree .la-list-tree__row-2, .la-list-tree .la-list-tree__row-3, .la-list-tree .la-list-tree__twig, .la-list-tree .la-list-tree__trunk { animation: none !important; } }
`

export function ListTreeIcon({ size = 24, animate, className, ...props }: ListTreeIconProps) {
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
      className={`la-list-tree${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-tree__root" d="M8 5h13" />
      <path className="la-list-tree__row-2" pathLength={1} d="M13 12h8" />
      <path className="la-list-tree__row-3" pathLength={1} d="M13 19h8" />
      <path className="la-list-tree__twig" pathLength={1} d="M3 10a2 2 0 0 0 2 2h3" />
      <path className="la-list-tree__trunk" pathLength={1} d="M3 5v12a2 2 0 0 0 2 2h3" />
    </svg>
  )
}

export default ListTreeIcon
