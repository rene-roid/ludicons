import { type SVGProps } from 'react'

export interface ArrowUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Revolving door: the pair winds back, then spins half a turn, sinking into depth as it goes, so the two arrows trade places; it overshoots and rocks to rest, then each arrow crouches and shoots out the way it points, one just after the other.
const css = `
.la-arrow-up-down__door { transform-box: view-box; transform-origin: 12px 12px; }
.la-arrow-up-down__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-arrow-up-down:hover .la-arrow-up-down__door, .la-arrow-up-down.la-on .la-arrow-up-down__door { animation: la-arrow-up-down-spin 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__body, .la-arrow-up-down.la-on .la-arrow-up-down__body { animation: la-arrow-up-down-depth 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__a, .la-arrow-up-down.la-on .la-arrow-up-down__a { animation: la-arrow-up-down-pump-a 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__b, .la-arrow-up-down.la-on .la-arrow-up-down__b { animation: la-arrow-up-down-pump-b 1.15s both; }
@keyframes la-arrow-up-down-spin {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  44%  { transform: rotate(192deg); animation-timing-function: steps(1, end); }
  44.1% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  56%  { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  66%  { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-arrow-up-down-depth {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: scale(.95); animation-timing-function: ease-in; }
  29%  { transform: scale(.78); animation-timing-function: ease-out; }
  44%  { transform: scale(1.06); animation-timing-function: ease-in-out; }
  56%  { transform: scale(.98); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-arrow-up-down-pump-a {
  0%, 52% { transform: none; animation-timing-function: ease-in-out; }
  60%  { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%  { transform: translate(0px, -2.2px); animation-timing-function: ease-in-out; }
  80%  { transform: translate(0px, 0.5px); animation-timing-function: ease-in-out; }
  89%  { transform: translate(0px, -0.15px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-up-down-pump-b {
  0%, 56% { transform: none; animation-timing-function: ease-in-out; }
  64%  { transform: translate(0px, -0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%  { transform: translate(0px, 2.2px); animation-timing-function: ease-in-out; }
  84%  { transform: translate(0px, -0.5px); animation-timing-function: ease-in-out; }
  93%  { transform: translate(0px, 0.15px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-down .la-arrow-up-down__door, .la-arrow-up-down .la-arrow-up-down__body, .la-arrow-up-down .la-arrow-up-down__a, .la-arrow-up-down .la-arrow-up-down__b { animation: none !important; } }
`

export function ArrowUpDownIcon({ size = 24, animate, className, ...props }: ArrowUpDownIconProps) {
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
      className={`la-arrow-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-up-down__door">
        <g className="la-arrow-up-down__body">
          <g className="la-arrow-up-down__a">
            <path d="m3 8 4-4 4 4" />
            <path d="M7 4v16" />
          </g>
          <g className="la-arrow-up-down__b">
            <path d="m21 16-4 4-4-4" />
            <path d="M17 20V4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ArrowUpDownIcon
