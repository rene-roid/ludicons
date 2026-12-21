import { type SVGProps } from 'react'

export interface ArrowDownZAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow sweeps down, then the labels are counted off one after the other in sort order, the top one first: each draws back and steps the way the arrow points. They never trade places.
const css = `
.la-arrow-down-z-a:hover .la-arrow-down-z-a__arrow, .la-arrow-down-z-a.la-on .la-arrow-down-z-a__arrow { animation: la-arrow-down-z-a-nudge .64s ease-in-out both; }
.la-arrow-down-z-a:hover .la-arrow-down-z-a__top, .la-arrow-down-z-a.la-on .la-arrow-down-z-a__top { animation: la-arrow-down-z-a-first .48s .14s ease-in-out both; }
.la-arrow-down-z-a:hover .la-arrow-down-z-a__bottom, .la-arrow-down-z-a.la-on .la-arrow-down-z-a__bottom { animation: la-arrow-down-z-a-second .48s .4s ease-in-out both; }
@keyframes la-arrow-down-z-a-nudge {
  0%, 100% { transform: none; }
  24% { transform: translateY(-1.5px); }
  54% { transform: translateY(2.5px); }
}
@keyframes la-arrow-down-z-a-first {
  0%, 100% { transform: none; }
  35% { transform: translateY(-1.8px); }
  70% { transform: translateY(1px); }
}
@keyframes la-arrow-down-z-a-second {
  0%, 100% { transform: none; }
  35% { transform: translateY(-.8px); }
  70% { transform: translateY(2.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-z-a .la-arrow-down-z-a__arrow, .la-arrow-down-z-a .la-arrow-down-z-a__top, .la-arrow-down-z-a .la-arrow-down-z-a__bottom { animation: none !important; } }
`

export function ArrowDownZAIcon({ size = 24, animate, className, ...props }: ArrowDownZAIconProps) {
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
      className={`la-arrow-down-z-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-z-a__arrow">
        <path d="m3 16 4 4 4-4" />
        <path d="M7 4v16" />
      </g>
      <g className="la-arrow-down-z-a__top">
        <path d="M15 4h5l-5 6h5" />
      </g>
      <g className="la-arrow-down-z-a__bottom">
        <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
        <path d="M20 18h-5" />
      </g>
    </svg>
  )
}

export default ArrowDownZAIcon
