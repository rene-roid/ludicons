import { type SVGProps } from 'react'

export interface ArrowDownAZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the pair gets shuffled out of order, then juggled back past each other into place, spinning as they pass, while the arrow pumps down.
const css = `
.la-arrow-down-a-z__top, .la-arrow-down-a-z__bottom { transform-box: fill-box; transform-origin: center; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__arrow, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__arrow { animation: la-arrow-down-a-z-nudge 1.3s ease-in-out both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__top, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__top { animation: la-arrow-down-a-z-up 1.3s both; }
.la-arrow-down-a-z:hover .la-arrow-down-a-z__bottom, .la-arrow-down-a-z.la-on .la-arrow-down-a-z__bottom { animation: la-arrow-down-a-z-down 1.3s both; }
@keyframes la-arrow-down-a-z-nudge {
  0%, 40%, 100% { transform: none; }
  50% { transform: translateY(-1.2px); }
  66% { transform: translateY(2.4px); }
  80% { transform: translateY(-.6px); }
  90% { transform: translateY(.2px); }
}
@keyframes la-arrow-down-a-z-up {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(3px, 5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(3px, 5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(-1.4px) rotate(6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(.3px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-arrow-down-a-z-down {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(-2px, -5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(-10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(-2px, -5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(1.2px) rotate(-6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(-.3px) rotate(2deg); }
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
