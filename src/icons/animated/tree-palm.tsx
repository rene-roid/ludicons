import { type SVGProps } from 'react'

export interface TreePalmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New leaves: the three fronds draw back into the crown of the palm, then unfold from it again one after another.
const css = `
.la-tree-palm .la-tree-palm__left { transform-box: view-box; transform-origin: 12.4px 8px; }
.la-tree-palm .la-tree-palm__right { transform-box: view-box; transform-origin: 13.4px 8.2px; }
.la-tree-palm .la-tree-palm__low { transform-box: view-box; transform-origin: 12.4px 9px; }
.la-tree-palm:hover .la-tree-palm__left, .la-tree-palm.la-on .la-tree-palm__left { animation: la-tree-palm-left 1s both; }
.la-tree-palm:hover .la-tree-palm__right, .la-tree-palm.la-on .la-tree-palm__right { animation: la-tree-palm-right 1s both; }
.la-tree-palm:hover .la-tree-palm__low, .la-tree-palm.la-on .la-tree-palm__low { animation: la-tree-palm-low 1s both; }
@keyframes la-tree-palm-left {
  0%, 1% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 32% { transform: scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-tree-palm-right {
  0%, 4% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { transform: scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  77%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-tree-palm-low {
  0%, 8% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33%, 56% { transform: scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-tree-palm .la-tree-palm__left, .la-tree-palm .la-tree-palm__right, .la-tree-palm .la-tree-palm__low { animation: none !important; } }
`

export function TreePalmIcon({ size = 24, animate, className, ...props }: TreePalmIconProps) {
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
      className={`la-tree-palm${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
      <path className="la-tree-palm__left" d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
      <path className="la-tree-palm__right" d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
      <path className="la-tree-palm__low" d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35" />
    </svg>
  )
}

export default TreePalmIcon
