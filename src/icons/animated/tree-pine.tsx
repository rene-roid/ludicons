import { type SVGProps, useId } from 'react'

export interface TreePineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tree grows: its bottom tier folds in behind the others until it is a small tree with two tiers, and then
// it shoots up to its full height, the bottom tier spreading out under it, and stands thick for a beat.
const css = `
.la-tree-pine .la-tree-pine__fx-grow { opacity: 0; }
.la-tree-pine:hover .la-tree-pine__tree, .la-tree-pine.la-on .la-tree-pine__tree { animation: la-tree-pine-tree 0.95s both; }
.la-tree-pine:hover .la-tree-pine__fx-grow, .la-tree-pine.la-on .la-tree-pine__fx-grow { animation: la-tree-pine-grow 0.95s both; }
.la-tree-pine:hover .la-tree-pine__fx-grow-up, .la-tree-pine.la-on .la-tree-pine__fx-grow-up { animation: la-tree-pine-up 0.95s both; }
.la-tree-pine:hover .la-tree-pine__fx-grow-left, .la-tree-pine.la-on .la-tree-pine__fx-grow-left { animation: la-tree-pine-left 0.95s both; }
.la-tree-pine:hover .la-tree-pine__fx-grow-right, .la-tree-pine.la-on .la-tree-pine__fx-grow-right { animation: la-tree-pine-right 0.95s both; }
.la-tree-pine:hover .la-tree-pine__sign, .la-tree-pine.la-on .la-tree-pine__sign { animation: la-tree-pine-weight 0.95s both; }
@keyframes la-tree-pine-tree {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.53% { opacity: 0; animation-timing-function: steps(1, end); }
  98.42%, 100% { opacity: 1; }
}
@keyframes la-tree-pine-grow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.53% { opacity: 1; animation-timing-function: steps(1, end); }
  98.42%, 100% { opacity: 0; }
}
@keyframes la-tree-pine-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  25.26%, 33.68% { transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-tree-pine-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  25.26%, 33.68% { transform: translate(3.4px, 0px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-tree-pine-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  25.26%, 33.68% { transform: translate(-3.4px, 0px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-tree-pine-weight {
  0%, 33.68% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.42%, 71.58% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-tree-pine .la-tree-pine__tree, .la-tree-pine .la-tree-pine__fx-grow, .la-tree-pine .la-tree-pine__fx-grow-up, .la-tree-pine .la-tree-pine__fx-grow-left, .la-tree-pine .la-tree-pine__fx-grow-right, .la-tree-pine .la-tree-pine__sign { animation: none !important; } }
`

export function TreePineIcon({ size = 24, animate, className, ...props }: TreePineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-tree-pine-behind-${uid}`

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
      className={`la-tree-pine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={behindId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-tree-pine__fx-grow-up" fill="#000" stroke="none" d="M6.3 13 6 12.300 9 9 8 7.300 12 3l4 4.300L15 9l3 3.300-.3.700z" />
        </mask>
      </defs>
      <g className="la-tree-pine__sign">
        <path className="la-tree-pine__tree" d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z" />
        <path d="M12 22v-3" />
        <g className="la-tree-pine__fx-grow">
          <g mask={`url(#${behindId})`}>
            <path className="la-tree-pine__fx-grow-left" d="M7 14l-3 3.3a1 1 0 0 0 .7 1.700H12" />
            <path className="la-tree-pine__fx-grow-right" d="M17 14l3 3.3a1 1 0 0 1-.7 1.700H12" />
          </g>
          <path className="la-tree-pine__fx-grow-up" d="M7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17" />
        </g>
      </g>
    </svg>
  )
}

export default TreePineIcon
