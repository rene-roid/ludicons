import type { SVGProps } from 'react'

export interface LayoutArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way round: the arrow is wound in to its tail and sets off down the column, and as its head comes past each
// tile the tile goes solid with a kick, the first one, then the next; they stay lit for a moment and are let go in
// the same order.
const css = `
.la-layout-arrow-down .la-layout-arrow-down__fx-a { transform-box: view-box; transform-origin: 6.5px 6.5px; }
.la-layout-arrow-down .la-layout-arrow-down__fx-b { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-layout-arrow-down .la-layout-arrow-down__fx-a { opacity: 0; }
.la-layout-arrow-down .la-layout-arrow-down__fx-b { opacity: 0; }
.la-layout-arrow-down:hover .la-layout-arrow-down__shaft, .la-layout-arrow-down.la-on .la-layout-arrow-down__shaft { animation: la-layout-arrow-down-shaft 1.2s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__head, .la-layout-arrow-down.la-on .la-layout-arrow-down__head { animation: la-layout-arrow-down-head 1.2s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__fx-a, .la-layout-arrow-down.la-on .la-layout-arrow-down__fx-a { animation: la-layout-arrow-down-light-a 1.2s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__tile-a, .la-layout-arrow-down.la-on .la-layout-arrow-down__tile-a { animation: la-layout-arrow-down-kick-a 1.2s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__fx-b, .la-layout-arrow-down.la-on .la-layout-arrow-down__fx-b { animation: la-layout-arrow-down-light-b 1.2s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__tile-b, .la-layout-arrow-down.la-on .la-layout-arrow-down__tile-b { animation: la-layout-arrow-down-kick-b 1.2s both; }
@keyframes la-layout-arrow-down-shaft {
  0% { d: path("M18 3v18"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { d: path("M18 3v4.4"); animation-timing-function: linear; }
  23.33% { d: path("M18 3v4.4"); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  51.67%, 100% { d: path("M18 3v18"); }
}
@keyframes la-layout-arrow-down-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { transform: translate(0px, -13.6px); animation-timing-function: linear; }
  23.33% { transform: translate(0px, -13.6px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  51.67%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-light-a {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; transform: scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.58%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-layout-arrow-down-kick-a {
  0% { transform: none; animation-timing-function: linear; }
  25.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-light-b {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.08%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-layout-arrow-down-kick-b {
  0% { transform: none; animation-timing-function: linear; }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-down .la-layout-arrow-down__shaft, .la-layout-arrow-down .la-layout-arrow-down__head, .la-layout-arrow-down .la-layout-arrow-down__fx-a, .la-layout-arrow-down .la-layout-arrow-down__tile-a, .la-layout-arrow-down .la-layout-arrow-down__fx-b, .la-layout-arrow-down .la-layout-arrow-down__tile-b { animation: none !important; } }
`

export function LayoutArrowDownIcon({ size = 24, animate, className, ...props }: LayoutArrowDownIconProps) {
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
      className={`la-layout-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layout-arrow-down__tile-a">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect className="la-layout-arrow-down__fx-a" width="7" height="7" x="3" y="3" rx="1" fill="currentColor" />
      </g>
      <g className="la-layout-arrow-down__tile-b">
        <rect width="7" height="7" x="3" y="14" rx="1" />
        <rect className="la-layout-arrow-down__fx-b" width="7" height="7" x="3" y="14" rx="1" fill="currentColor" />
      </g>
      <path className="la-layout-arrow-down__shaft" d="M18 3v18" />
      <path className="la-layout-arrow-down__head" d="m21 18-3 3-3-3" />
    </svg>
  )
}

export default LayoutArrowDownIcon
