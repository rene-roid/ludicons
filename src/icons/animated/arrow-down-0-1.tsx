import { type SVGProps } from 'react'

export interface ArrowDown01IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the pair appears in the wrong order and the two are juggled past each other into place, spinning as they pass, while the arrow pumps down.
const css = `
.la-arrow-down-0-1__top, .la-arrow-down-0-1__bottom { transform-box: fill-box; transform-origin: center; }
.la-arrow-down-0-1:hover .la-arrow-down-0-1__arrow, .la-arrow-down-0-1.la-on .la-arrow-down-0-1__arrow { animation: la-arrow-down-0-1-nudge .9s ease-in-out both; }
.la-arrow-down-0-1:hover .la-arrow-down-0-1__top, .la-arrow-down-0-1.la-on .la-arrow-down-0-1__top { animation: la-arrow-down-0-1-up .9s both; }
.la-arrow-down-0-1:hover .la-arrow-down-0-1__bottom, .la-arrow-down-0-1.la-on .la-arrow-down-0-1__bottom { animation: la-arrow-down-0-1-down .9s both; }
@keyframes la-arrow-down-0-1-nudge {
  0%, 100% { transform: none; }
  20% { transform: translateY(-1.2px); }
  46% { transform: translateY(2.4px); }
  68% { transform: translateY(-.6px); }
  84% { transform: translateY(.2px); }
}
@keyframes la-arrow-down-0-1-up {
  0%   { transform: translateY(10px); opacity: 0; }
  16%  { transform: translateY(10px); opacity: 1; animation-timing-function: ease-in-out; }
  52%  { transform: translate(3px, 5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  80%  { transform: translateY(-1.4px) rotate(6deg); animation-timing-function: ease-in-out; }
  91%  { transform: translateY(.3px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-arrow-down-0-1-down {
  0%   { transform: translateY(-10px); opacity: 0; }
  16%  { transform: translateY(-10px); opacity: 1; animation-timing-function: ease-in-out; }
  52%  { transform: translate(-2px, -5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  80%  { transform: translateY(1.2px) rotate(-6deg); animation-timing-function: ease-in-out; }
  91%  { transform: translateY(-.3px) rotate(2deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-0-1 .la-arrow-down-0-1__arrow, .la-arrow-down-0-1 .la-arrow-down-0-1__top, .la-arrow-down-0-1 .la-arrow-down-0-1__bottom { animation: none !important; } }
`

export function ArrowDown01Icon({ size = 24, animate, className, ...props }: ArrowDown01IconProps) {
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
      className={`la-arrow-down-0-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-0-1__arrow">
        <path d="m3 16 4 4 4-4" />
        <path d="M7 20V4" />
      </g>
      <g className="la-arrow-down-0-1__top">
        <rect x="15" y="4" width="4" height="6" ry="2" />
      </g>
      <g className="la-arrow-down-0-1__bottom">
        <path d="M17 20v-6h-2" />
        <path d="M15 20h4" />
      </g>
    </svg>
  )
}

export default ArrowDown01Icon
