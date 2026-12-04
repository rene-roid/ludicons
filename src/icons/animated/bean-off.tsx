import type { SVGProps } from 'react'

export interface BeanOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No beans: the slash pulls back and the cuts in the bean heal (__fx patches); the jumping bean jerks one way,
// then the other and crouches to leap, but the slash slices back down as it rises and pins it, cut again:
// the blow squashes the whole sign, which shivers to a halt.
const css = `
.la-bean-off .la-bean-off__thud { transform-box: view-box; transform-origin: 12px 23px; }
.la-bean-off .la-bean-off__hop { transform-box: view-box; transform-origin: 12px 12px; }
.la-bean-off .la-bean-off__squash { transform-box: view-box; transform-origin: 12px 22px; }
.la-bean-off .la-bean-off__fx-patch-rim, .la-bean-off .la-bean-off__fx-patch-pit, .la-bean-off .la-bean-off__fx-patch-top { opacity: 0; }
.la-bean-off:hover .la-bean-off__thud, .la-bean-off.la-on .la-bean-off__thud { animation: la-bean-off-thud .9s both; }
.la-bean-off:hover .la-bean-off__hop, .la-bean-off.la-on .la-bean-off__hop { animation: la-bean-off-hop .9s both; }
.la-bean-off:hover .la-bean-off__squash, .la-bean-off.la-on .la-bean-off__squash { animation: la-bean-off-squash .9s both; }
.la-bean-off:hover .la-bean-off__slash, .la-bean-off.la-on .la-bean-off__slash { animation: la-bean-off-slash .9s both; }
.la-bean-off:hover .la-bean-off__fx-patch-rim, .la-bean-off.la-on .la-bean-off__fx-patch-rim { animation: la-bean-off-patch-rim .9s steps(1, end) both; }
.la-bean-off:hover .la-bean-off__fx-patch-pit, .la-bean-off.la-on .la-bean-off__fx-patch-pit { animation: la-bean-off-patch-pit .9s steps(1, end) both; }
.la-bean-off:hover .la-bean-off__fx-patch-top, .la-bean-off.la-on .la-bean-off__fx-patch-top { animation: la-bean-off-patch-top .9s steps(1, end) both; }
@keyframes la-bean-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.11%, 42.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.89%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bean-off-patch-rim {
  0% { opacity: 0; }
  5% { opacity: 1; }
  48.89%, 100% { opacity: 0; }
}
@keyframes la-bean-off-patch-pit {
  0% { opacity: 0; }
  7.78% { opacity: 1; }
  48.89%, 100% { opacity: 0; }
}
@keyframes la-bean-off-patch-top {
  0% { opacity: 0; }
  9.44% { opacity: 1; }
  48.89%, 100% { opacity: 0; }
}
@keyframes la-bean-off-hop {
  0%, 12.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { transform: translateX(-1px) rotate(-11deg); animation-timing-function: ease-in-out; }
  24.44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateX(1px) rotate(12deg); animation-timing-function: ease-in-out; }
  36.67%, 100% { transform: none; }
}
@keyframes la-bean-off-squash {
  0%, 36.67% { transform: none; animation-timing-function: ease-in-out; }
  43.89% { transform: scale(1.1, .82); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.89%, 100% { transform: none; }
}
@keyframes la-bean-off-thud {
  0%, 48.89% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.44% { transform: scale(1.04, .86); animation-timing-function: ease-in-out; }
  63.33% { transform: scale(.98, 1.04); animation-timing-function: ease-in-out; }
  68.89% { transform: scale(1.015, .975); animation-timing-function: ease-in-out; }
  73.89% { transform: scale(.995, 1.01); animation-timing-function: ease-in-out; }
  78.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bean-off .la-bean-off__thud, .la-bean-off .la-bean-off__hop, .la-bean-off .la-bean-off__squash, .la-bean-off .la-bean-off__slash, .la-bean-off .la-bean-off__fx-patch-rim, .la-bean-off .la-bean-off__fx-patch-pit, .la-bean-off .la-bean-off__fx-patch-top { animation: none !important; } }
`

export function BeanOffIcon({ size = 24, animate, className, ...props }: BeanOffIconProps) {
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
      className={`la-bean-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bean-off__thud">
        <g className="la-bean-off__hop">
          <g className="la-bean-off__squash">
            <path d="M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1" />
            <path d="M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66" />
            <path d="M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4 4 0 0 1 2.039 2.04" />
            <path className="la-bean-off__fx-patch-rim" d="M17.9 17.9A13.96 13.96 0 0 0 20.317 14.66" />
            <path className="la-bean-off__fx-patch-pit" d="M11.828 11.828A4 4 0 0 0 12.659 7.381" />
            <path className="la-bean-off__fx-patch-top" d="M10.75 5.093A6 6 0 0 0 10.165 6.598C9.954 7.478 9.64 8.36 9 9" />
          </g>
        </g>
        <line className="la-bean-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
    </svg>
  )
}

export default BeanOffIcon
