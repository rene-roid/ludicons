import type { SVGProps } from 'react'

export interface LayoutArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way round: the arrow is wound in to its tail and sets off along the row, and as its head comes past each tile
// the tile goes solid with a kick, the first one, then the next; they stay lit for a moment and are let go in the
// same order.
const css = `
.la-layout-arrow-right .la-layout-arrow-right__fx-a { transform-box: view-box; transform-origin: 6.5px 6.5px; }
.la-layout-arrow-right .la-layout-arrow-right__fx-b { transform-box: view-box; transform-origin: 17.5px 6.5px; }
.la-layout-arrow-right .la-layout-arrow-right__fx-a { opacity: 0; }
.la-layout-arrow-right .la-layout-arrow-right__fx-b { opacity: 0; }
.la-layout-arrow-right:hover .la-layout-arrow-right__shaft, .la-layout-arrow-right.la-on .la-layout-arrow-right__shaft { animation: la-layout-arrow-right-shaft 1.2s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__head, .la-layout-arrow-right.la-on .la-layout-arrow-right__head { animation: la-layout-arrow-right-head 1.2s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__fx-a, .la-layout-arrow-right.la-on .la-layout-arrow-right__fx-a { animation: la-layout-arrow-right-light-a 1.2s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__tile-a, .la-layout-arrow-right.la-on .la-layout-arrow-right__tile-a { animation: la-layout-arrow-right-kick-a 1.2s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__fx-b, .la-layout-arrow-right.la-on .la-layout-arrow-right__fx-b { animation: la-layout-arrow-right-light-b 1.2s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__tile-b, .la-layout-arrow-right.la-on .la-layout-arrow-right__tile-b { animation: la-layout-arrow-right-kick-b 1.2s both; }
@keyframes la-layout-arrow-right-shaft {
  0% { d: path("M3 18h18"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { d: path("M3 18h4.4"); animation-timing-function: linear; }
  23.33% { d: path("M3 18h4.4"); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  51.67%, 100% { d: path("M3 18h18"); }
}
@keyframes la-layout-arrow-right-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { transform: translate(-13.6px, 0px); animation-timing-function: linear; }
  23.33% { transform: translate(-13.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  51.67%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-light-a {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; transform: scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.58%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-layout-arrow-right-kick-a {
  0% { transform: none; animation-timing-function: linear; }
  25.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-light-b {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.08%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-layout-arrow-right-kick-b {
  0% { transform: none; animation-timing-function: linear; }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-right .la-layout-arrow-right__shaft, .la-layout-arrow-right .la-layout-arrow-right__head, .la-layout-arrow-right .la-layout-arrow-right__fx-a, .la-layout-arrow-right .la-layout-arrow-right__tile-a, .la-layout-arrow-right .la-layout-arrow-right__fx-b, .la-layout-arrow-right .la-layout-arrow-right__tile-b { animation: none !important; } }
`

export function LayoutArrowRightIcon({ size = 24, animate, className, ...props }: LayoutArrowRightIconProps) {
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
      className={`la-layout-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layout-arrow-right__tile-a">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect className="la-layout-arrow-right__fx-a" width="7" height="7" x="3" y="3" rx="1" fill="currentColor" />
      </g>
      <g className="la-layout-arrow-right__tile-b">
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect className="la-layout-arrow-right__fx-b" width="7" height="7" x="14" y="3" rx="1" fill="currentColor" />
      </g>
      <path className="la-layout-arrow-right__shaft" d="M3 18h18" />
      <path className="la-layout-arrow-right__head" d="m18 21 3-3-3-3" />
    </svg>
  )
}

export default LayoutArrowRightIcon
