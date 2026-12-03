import { type SVGProps } from 'react'

export interface ArrowDownAZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the pair appears in the wrong order and the two are juggled past each other into place, spinning as they pass, while the arrow pumps down.
const css = `
.la-arrow-down-a-z__top, .la-arrow-down-a-z__bottom { transform-box: fill-box; transform-origin: center; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__arrow, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__arrow { animation: la-arrow-down-a-z-nudge .9s ease-in-out both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__top, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__top { animation: la-arrow-down-a-z-up .9s both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__bottom, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__bottom { animation: la-arrow-down-a-z-down .9s both; }
@keyframes la-arrow-down-a-z-nudge {
  0%, 100% { transform: none; }
  20% { transform: translateY(-1.2px); }
  46% { transform: translateY(2.4px); }
  68% { transform: translateY(-.6px); }
  84% { transform: translateY(.2px); }
}
@keyframes la-arrow-down-a-z-up {
  0%   { transform: translateY(10px); opacity: 0; }
  16%  { transform: translateY(10px); opacity: 1; animation-timing-function: ease-in-out; }
  52%  { transform: translate(3px, 5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  80%  { transform: translateY(-1.4px) rotate(6deg); animation-timing-function: ease-in-out; }
  91%  { transform: translateY(.3px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-arrow-down-a-z-down {
  0%   { transform: translateY(-10px); opacity: 0; }
  16%  { transform: translateY(-10px); opacity: 1; animation-timing-function: ease-in-out; }
  52%  { transform: translate(-2px, -5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  80%  { transform: translateY(1.2px) rotate(-6deg); animation-timing-function: ease-in-out; }
  91%  { transform: translateY(-.3px) rotate(2deg); }
  100% { transform: none; }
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
