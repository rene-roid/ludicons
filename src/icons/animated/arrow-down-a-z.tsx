import { type SVGProps } from 'react'

export interface ArrowDownAZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow sweeps down, then the labels are counted off one after the other in sort order, the top one first: each draws back and steps the way the arrow points. They never trade places.
const css = `
.la-arrow-down-a-z:hover .la-arrow-down-a-z__arrow, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__arrow { animation: la-arrow-down-a-z-nudge .64s ease-in-out both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__top, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__top { animation: la-arrow-down-a-z-first .48s .14s ease-in-out both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__bottom, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__bottom { animation: la-arrow-down-a-z-second .48s .4s ease-in-out both; }
@keyframes la-arrow-down-a-z-nudge {
  0%, 100% { transform: none; }
  24% { transform: translateY(-1.5px); }
  54% { transform: translateY(2.5px); }
}
@keyframes la-arrow-down-a-z-first {
  0%, 100% { transform: none; }
  35% { transform: translateY(-1.8px); }
  70% { transform: translateY(1px); }
}
@keyframes la-arrow-down-a-z-second {
  0%, 100% { transform: none; }
  35% { transform: translateY(-.8px); }
  70% { transform: translateY(2.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-a-z .la-arrow-down-a-z__arrow, .la-arrow-down-a-z .la-arrow-down-a-z__top, .la-arrow-down-a-z .la-arrow-down-a-z__bottom { animation: none !important; } }
`

export function ArrowDownAZIcon({ size = 24, animate, className, ...props }: ArrowDownAZIconProps) {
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
      className={`la-arrow-down-a-z${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-a-z__arrow">
        <path d="m3 16 4 4 4-4" />
        <path d="M7 20V4" />
      </g>
      <g className="la-arrow-down-a-z__top">
        <path d="M20 8h-5" />
        <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
      </g>
      <g className="la-arrow-down-a-z__bottom">
        <path d="M15 14h5l-5 6h5" />
      </g>
    </svg>
  )
}

export default ArrowDownAZIcon
