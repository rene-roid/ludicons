import { type SVGProps } from 'react'

export interface ArrowDown10IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the pair gets shuffled out of order, then juggled back past each other into place, spinning as they pass, while the arrow pumps down.
const css = `
.la-arrow-down-1-0__top, .la-arrow-down-1-0__bottom { transform-box: fill-box; transform-origin: center; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__arrow, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__arrow { animation: la-arrow-down-1-0-nudge 1.3s ease-in-out both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__top, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__top { animation: la-arrow-down-1-0-up 1.3s both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__bottom, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__bottom { animation: la-arrow-down-1-0-down 1.3s both; }
@keyframes la-arrow-down-1-0-nudge {
  0%, 40%, 100% { transform: none; }
  50% { transform: translateY(-1.2px); }
  66% { transform: translateY(2.4px); }
  80% { transform: translateY(-.6px); }
  90% { transform: translateY(.2px); }
}
@keyframes la-arrow-down-1-0-up {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(3px, 5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(3px, 5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(-1.4px) rotate(6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(.3px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-arrow-down-1-0-down {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(-2px, -5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(-10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(-2px, -5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(1.2px) rotate(-6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(-.3px) rotate(2deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-1-0 .la-arrow-down-1-0__arrow, .la-arrow-down-1-0 .la-arrow-down-1-0__top, .la-arrow-down-1-0 .la-arrow-down-1-0__bottom { animation: none !important; } }
`

export function ArrowDown10Icon({ size = 24, animate, className, ...props }: ArrowDown10IconProps) {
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
      className={`la-arrow-down-1-0${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-1-0__arrow">
        <path d="m3 16 4 4 4-4" />
        <path d="M7 20V4" />
      </g>
      <g className="la-arrow-down-1-0__top">
        <path d="M17 10V4h-2" />
        <path d="M15 10h4" />
      </g>
      <g className="la-arrow-down-1-0__bottom">
        <rect x="15" y="14" width="4" height="6" ry="2" />
      </g>
    </svg>
  )
}

export default ArrowDown10Icon
