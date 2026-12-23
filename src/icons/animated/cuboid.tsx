import type { SVGProps } from 'react'

export interface CuboidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pushed in and extruded: the far end is rammed back along the block until only a short stub is left, holds a beat, then
// shoots out again to its full length. The three long edges are dashes that shorten with the end they are joined to.
const css = `
.la-cuboid .la-cuboid__fx-end { opacity: 0; }
.la-cuboid .la-cuboid__fx-near { opacity: 0; }
.la-cuboid .la-cuboid__fx-top { opacity: 0; }
.la-cuboid .la-cuboid__fx-edge { opacity: 0; }
.la-cuboid .la-cuboid__fx-bottom { opacity: 0; }
.la-cuboid:hover .la-cuboid__solid, .la-cuboid.la-on .la-cuboid__solid { animation: la-cuboid-hide 1s both; }
.la-cuboid:hover .la-cuboid__fx-near, .la-cuboid.la-on .la-cuboid__fx-near { animation: la-cuboid-show 1s both; }
.la-cuboid:hover .la-cuboid__fx-end, .la-cuboid.la-on .la-cuboid__fx-end { animation: la-cuboid-show 1s both, la-cuboid-ram 1s both; }
.la-cuboid:hover .la-cuboid__fx-top, .la-cuboid.la-on .la-cuboid__fx-top { animation: la-cuboid-show 1s both, la-cuboid-top 1s both; }
.la-cuboid:hover .la-cuboid__fx-edge, .la-cuboid.la-on .la-cuboid__fx-edge { animation: la-cuboid-show 1s both, la-cuboid-edge 1s both; }
.la-cuboid:hover .la-cuboid__fx-bottom, .la-cuboid.la-on .la-cuboid__fx-bottom { animation: la-cuboid-show 1s both, la-cuboid-bottom 1s both; }
@keyframes la-cuboid-hide { 0%, 1% { opacity: 1; animation-timing-function: steps(1, end); } 2%, 96% { opacity: 0; animation-timing-function: steps(1, end); } 97%, 100% { opacity: 1; } }
@keyframes la-cuboid-show { 0%, 1% { opacity: 0; animation-timing-function: steps(1, end); } 2%, 96% { opacity: 1; animation-timing-function: steps(1, end); } 97%, 100% { opacity: 0; } }
@keyframes la-cuboid-ram {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  38%, 52% { transform: translate(-6.5px, 3.9px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-cuboid-top {
  0%, 2% { stroke-dasharray: 10 20; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  38%, 52% { stroke-dasharray: 3.5 20; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  94%, 100% { stroke-dasharray: 10 20; }
}
@keyframes la-cuboid-edge {
  0%, 2% { stroke-dasharray: 10 20; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  38%, 52% { stroke-dasharray: 4.45 20; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  94%, 100% { stroke-dasharray: 10 20; }
}
@keyframes la-cuboid-bottom {
  0%, 2% { stroke-dasharray: 10 20; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  38%, 52% { stroke-dasharray: 3.5 20; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  94%, 100% { stroke-dasharray: 10 20; }
}
@media (prefers-reduced-motion: reduce) { .la-cuboid .la-cuboid__solid, .la-cuboid .la-cuboid__fx-near, .la-cuboid .la-cuboid__fx-end, .la-cuboid .la-cuboid__fx-top, .la-cuboid .la-cuboid__fx-edge, .la-cuboid .la-cuboid__fx-bottom { animation: none !important; } }
`

export function CuboidIcon({ size = 24, animate, className, ...props }: CuboidIconProps) {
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
      className={`la-cuboid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cuboid__solid">
        <path d="M10 22v-8" />
        <path d="M2.336 8.89 10 14l11.715-7.029" />
        <path d="M22 14a2 2 0 0 1-.971 1.715l-10 6a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715l10-6a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8z" />
      </g>
      <path className="la-cuboid__fx-near" d="M10 22v-8L2.336 8.89M11.029 21.715a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715" />
      <path className="la-cuboid__fx-top" pathLength={10} d="m2.971 8.285 10-6" />
      <path className="la-cuboid__fx-edge" pathLength={10} d="m10 14 11.715-7.029" />
      <path className="la-cuboid__fx-bottom" pathLength={10} d="m11.029 21.715 10-6" />
      <path className="la-cuboid__fx-end" d="M12.971 2.285a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8v6a2 2 0 0 1-.971 1.715" />
    </svg>
  )
}

export default CuboidIcon
