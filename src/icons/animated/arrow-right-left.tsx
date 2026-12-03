import { type SVGProps } from 'react'

export interface ArrowRightLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Revolving door: the pair winds back, then spins half a turn, sinking into depth as it goes, so the two arrows trade places; it overshoots and rocks to rest, then each arrow crouches and shoots out the way it points, one just after the other.
const css = `
.la-arrow-right-left__door { transform-box: view-box; transform-origin: 12px 12px; }
.la-arrow-right-left__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-arrow-right-left:hover .la-arrow-right-left__door, .la-arrow-right-left.la-on .la-arrow-right-left__door { animation: la-arrow-right-left-spin 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__body, .la-arrow-right-left.la-on .la-arrow-right-left__body { animation: la-arrow-right-left-depth 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__a, .la-arrow-right-left.la-on .la-arrow-right-left__a { animation: la-arrow-right-left-pump-a 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__b, .la-arrow-right-left.la-on .la-arrow-right-left__b { animation: la-arrow-right-left-pump-b 1.15s both; }
@keyframes la-arrow-right-left-spin {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  44%  { transform: rotate(192deg); animation-timing-function: steps(1, end); }
  44.1% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  56%  { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  66%  { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-arrow-right-left-depth {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: scale(.95); animation-timing-function: ease-in; }
  29%  { transform: scale(.78); animation-timing-function: ease-out; }
  44%  { transform: scale(1.06); animation-timing-function: ease-in-out; }
  56%  { transform: scale(.98); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-arrow-right-left-pump-a {
  0%, 52% { transform: none; animation-timing-function: ease-in-out; }
  60%  { transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%  { transform: translate(2.2px, 0px); animation-timing-function: ease-in-out; }
  80%  { transform: translate(-0.5px, 0px); animation-timing-function: ease-in-out; }
  89%  { transform: translate(0.15px, 0px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-right-left-pump-b {
  0%, 56% { transform: none; animation-timing-function: ease-in-out; }
  64%  { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%  { transform: translate(-2.2px, 0px); animation-timing-function: ease-in-out; }
  84%  { transform: translate(0.5px, 0px); animation-timing-function: ease-in-out; }
  93%  { transform: translate(-0.15px, 0px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right-left .la-arrow-right-left__door, .la-arrow-right-left .la-arrow-right-left__body, .la-arrow-right-left .la-arrow-right-left__a, .la-arrow-right-left .la-arrow-right-left__b { animation: none !important; } }
`

export function ArrowRightLeftIcon({ size = 24, animate, className, ...props }: ArrowRightLeftIconProps) {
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
      className={`la-arrow-right-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-right-left__door">
        <g className="la-arrow-right-left__body">
          <g className="la-arrow-right-left__a">
            <path d="m16 3 4 4-4 4" />
            <path d="M20 7H4" />
          </g>
          <g className="la-arrow-right-left__b">
            <path d="m8 21-4-4 4-4" />
            <path d="M4 17h16" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ArrowRightLeftIcon
