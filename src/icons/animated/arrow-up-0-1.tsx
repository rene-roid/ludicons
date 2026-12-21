import { type SVGProps } from 'react'

export interface ArrowUp01IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow sweeps up, then the labels are counted off one after the other in sort order, the bottom one first: each draws back and steps the way the arrow points. They never trade places.
const css = `
.la-arrow-up-0-1:hover .la-arrow-up-0-1__arrow, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__arrow { animation: la-arrow-up-0-1-nudge .64s ease-in-out both; }
.la-arrow-up-0-1:hover .la-arrow-up-0-1__top, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__top { animation: la-arrow-up-0-1-second .48s .4s ease-in-out both; }
.la-arrow-up-0-1:hover .la-arrow-up-0-1__bottom, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__bottom { animation: la-arrow-up-0-1-first .48s .14s ease-in-out both; }
@keyframes la-arrow-up-0-1-nudge {
  0%, 100% { transform: none; }
  24% { transform: translateY(1.5px); }
  54% { transform: translateY(-2.5px); }
}
@keyframes la-arrow-up-0-1-first {
  0%, 100% { transform: none; }
  35% { transform: translateY(1.8px); }
  70% { transform: translateY(-1px); }
}
@keyframes la-arrow-up-0-1-second {
  0%, 100% { transform: none; }
  35% { transform: translateY(.8px); }
  70% { transform: translateY(-2.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-0-1 .la-arrow-up-0-1__arrow, .la-arrow-up-0-1 .la-arrow-up-0-1__top, .la-arrow-up-0-1 .la-arrow-up-0-1__bottom { animation: none !important; } }
`

export function ArrowUp01Icon({ size = 24, animate, className, ...props }: ArrowUp01IconProps) {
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
      className={`la-arrow-up-0-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-up-0-1__arrow">
        <path d="m3 8 4-4 4 4" />
        <path d="M7 4v16" />
      </g>
      <g className="la-arrow-up-0-1__top">
        <rect x="15" y="4" width="4" height="6" ry="2" />
      </g>
      <g className="la-arrow-up-0-1__bottom">
        <path d="M17 20v-6h-2" />
        <path d="M15 20h4" />
      </g>
    </svg>
  )
}

export default ArrowUp01Icon
