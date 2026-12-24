import { type SVGProps, useId } from 'react'

export interface FolderTreeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One level opened: the lower folder folds up into its branch and the trunk draws up with it while ink runs across
// the upper folder; then the trunk grows down again and the lower folder opens out at its end, solid too, and the ink
// runs on out to the right, first from the upper folder, then from the lower one.
const css = `
.la-folder-tree .la-folder-tree__bottom { transform-box: view-box; transform-origin: 9px 18px; }
.la-folder-tree .la-folder-tree__fx-ink-1, .la-folder-tree .la-folder-tree__fx-ink-2 { opacity: 0; }
.la-folder-tree:hover .la-folder-tree__bottom, .la-folder-tree.la-on .la-folder-tree__bottom { animation: la-folder-tree-bottom 1.05s both; }
.la-folder-tree:hover .la-folder-tree__trunk, .la-folder-tree.la-on .la-folder-tree__trunk { animation: la-folder-tree-trunk 1.05s both; }
.la-folder-tree:hover .la-folder-tree__fx-ink-1, .la-folder-tree.la-on .la-folder-tree__fx-ink-1 { animation: la-folder-tree-ink-1 1.05s both; }
.la-folder-tree:hover .la-folder-tree__fx-ink-2, .la-folder-tree.la-on .la-folder-tree__fx-ink-2 { animation: la-folder-tree-ink-2 1.05s both; }
@keyframes la-folder-tree-bottom {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  15.24% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  15.33% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  64.76%, 100% { opacity: 1; transform: none; }
}
@keyframes la-folder-tree-trunk {
  0%, 10.48% { stroke-dasharray: 20 40; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  24.76%, 27.62% { stroke-dasharray: 6 40; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46.67%, 100% { stroke-dasharray: 20 40; }
}
@keyframes la-folder-tree-ink-1 {
  0% { opacity: 0; transform: translateX(-11px); animation-timing-function: steps(1, end); }
  8.57% { opacity: 1; transform: translateX(-11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.38%, 59.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.86% { opacity: 1; transform: translateX(11px); animation-timing-function: steps(1, end); }
  83.05%, 100% { opacity: 0; transform: translateX(11px); }
}
@keyframes la-folder-tree-ink-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.76%, 70.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29% { opacity: 1; transform: translateX(11px); animation-timing-function: steps(1, end); }
  94.48%, 100% { opacity: 0; transform: translateX(11px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-tree .la-folder-tree__bottom, .la-folder-tree .la-folder-tree__trunk, .la-folder-tree .la-folder-tree__fx-ink-1, .la-folder-tree .la-folder-tree__fx-ink-2 { animation: none !important; } }
`

export function FolderTreeIcon({ size = 24, animate, className, ...props }: FolderTreeIconProps) {
  const id = `la-folder-tree-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-one`}>
          <path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
        </clipPath>
        <clipPath id={`${id}-two`}>
          <path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
        </clipPath>
      </defs>
      <path d="M3 5a2 2 0 0 0 2 2h3" />
      <path className="la-folder-tree__trunk" d="M3 3v13a2 2 0 0 0 2 2h3" />
      <path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
      <g clipPath={`url(#${id}-one)`}>
        <path className="la-folder-tree__fx-ink-1" fill="currentColor" stroke="none" d="M11 2h11v9H11z" />
      </g>
      <g className="la-folder-tree__bottom">
        <path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
        <g clipPath={`url(#${id}-two)`}>
          <path className="la-folder-tree__fx-ink-2" fill="currentColor" stroke="none" d="M11 13h11v9H11z" />
        </g>
      </g>
    </svg>
  )
}

export default FolderTreeIcon
