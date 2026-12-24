import { type SVGProps } from 'react'

export interface TreesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growing: first the one tree and then the other sinks back to a sapling, and in the same order they grow up again to
// their full height.
const css = `
.la-trees .la-trees__round { transform-box: view-box; transform-origin: 7px 22px; }
.la-trees .la-trees__pine { transform-box: view-box; transform-origin: 13px 22px; }
.la-trees:hover .la-trees__round, .la-trees.la-on .la-trees__round { animation: la-trees-round 1s both; }
.la-trees:hover .la-trees__pine, .la-trees.la-on .la-trees__pine { animation: la-trees-pine 1s both; }
@keyframes la-trees-round {
  0%, 1% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 31% { transform: scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  65%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-trees-pine {
  0%, 14% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 50% { transform: scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-trees .la-trees__round, .la-trees .la-trees__pine { animation: none !important; } }
`

export function TreesIcon({ size = 24, animate, className, ...props }: TreesIconProps) {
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
      className={`la-trees${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-trees__round">
        <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" />
        <path d="M7 16v6" />
      </g>
      <g className="la-trees__pine">
        <path d="M13 19v3" />
        <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />
      </g>
    </svg>
  )
}

export default TreesIcon
