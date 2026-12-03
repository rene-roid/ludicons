import { type SVGProps } from 'react'

export interface ArrowUp01IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the pair gets shuffled out of order, then juggled back past each other into place, spinning as they pass, while the arrow pumps up.
const css = `
.la-arrow-up-0-1__top, .la-arrow-up-0-1__bottom { transform-box: fill-box; transform-origin: center; }
.la-arrow-up-0-1:hover .la-arrow-up-0-1__arrow, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__arrow { animation: la-arrow-up-0-1-nudge 1.3s ease-in-out both; }
.la-arrow-up-0-1:hover .la-arrow-up-0-1__top, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__top { animation: la-arrow-up-0-1-up 1.3s both; }
.la-arrow-up-0-1:hover .la-arrow-up-0-1__bottom, .la-arrow-up-0-1.la-on .la-arrow-up-0-1__bottom { animation: la-arrow-up-0-1-down 1.3s both; }
@keyframes la-arrow-up-0-1-nudge {
  0%, 40%, 100% { transform: none; }
  50% { transform: translateY(1.2px); }
  66% { transform: translateY(-2.4px); }
  80% { transform: translateY(.6px); }
  90% { transform: translateY(-.2px); }
}
@keyframes la-arrow-up-0-1-up {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(3px, 5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(3px, 5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(-1.4px) rotate(6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(.3px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-arrow-up-0-1-down {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  16%  { transform: translate(-2px, -5px) scale(.8) rotate(-25deg); animation-timing-function: ease-out; }
  30%, 36% { transform: translateY(-10px); animation-timing-function: ease-in-out; }
  64%  { transform: translate(-2px, -5px) scale(.8) rotate(25deg); animation-timing-function: ease-out; }
  84%  { transform: translateY(1.2px) rotate(-6deg); animation-timing-function: ease-in-out; }
  93%  { transform: translateY(-.3px) rotate(2deg); }
  100% { transform: none; }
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
