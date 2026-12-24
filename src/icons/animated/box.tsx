import { type SVGProps } from 'react'

export interface BoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Seen from every side: the box makes one smooth quarter turn, its front edge going round to the side as the
// next one comes to the front. Drawn as a real cube: the corners run on an ellipse and the edges are dashes as
// long as the distance between them.
const css = `
.la-box .la-box__fx-cube { opacity: 0; }
.la-box .la-box__fx-cube-e0, .la-box .la-box__fx-cube-e1, .la-box .la-box__fx-cube-e2, .la-box .la-box__fx-cube-e3 { transform-box: view-box; transform-origin: 0 0; }
.la-box:hover .la-box__real, .la-box.la-on .la-box__real { animation: la-box-real 0.75s both; }
.la-box:hover .la-box__fx-cube, .la-box.la-on .la-box__fx-cube { animation: la-box-cube 0.75s both; }
.la-box:hover .la-box__fx-cube-v0, .la-box.la-on .la-box__fx-cube-v0 { animation: la-box-v0 0.75s both; }
.la-box:hover .la-box__fx-cube-e0, .la-box.la-on .la-box__fx-cube-e0 { animation: la-box-e0 0.75s both; }
.la-box:hover .la-box__fx-cube-v1, .la-box.la-on .la-box__fx-cube-v1 { animation: la-box-v1 0.75s both; }
.la-box:hover .la-box__fx-cube-e1, .la-box.la-on .la-box__fx-cube-e1 { animation: la-box-e1 0.75s both; }
.la-box:hover .la-box__fx-cube-v2, .la-box.la-on .la-box__fx-cube-v2 { animation: la-box-v2 0.75s both; }
.la-box:hover .la-box__fx-cube-e2, .la-box.la-on .la-box__fx-cube-e2 { animation: la-box-e2 0.75s both; }
.la-box:hover .la-box__fx-cube-goes, .la-box.la-on .la-box__fx-cube-goes { animation: la-box-goes 0.75s both; }
.la-box:hover .la-box__fx-cube-v3, .la-box.la-on .la-box__fx-cube-v3 { animation: la-box-v3 0.75s both; }
.la-box:hover .la-box__fx-cube-e3, .la-box.la-on .la-box__fx-cube-e3 { animation: la-box-e3 0.75s both; }
.la-box:hover .la-box__fx-cube-comes, .la-box.la-on .la-box__fx-cube-comes { animation: la-box-comes 0.75s both; }
@keyframes la-box-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 1; }
}
@keyframes la-box-cube {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-box-v0 {
  0%, 2% { transform: translate(21px, 7px); animation-timing-function: linear; }
  17.6% { transform: translate(20.94px, 7.58px); animation-timing-function: linear; }
  33.07% { transform: translate(20.26px, 8.98px); animation-timing-function: linear; }
  48.67% { transform: translate(18.36px, 10.54px); animation-timing-function: linear; }
  64.27% { transform: translate(15.56px, 11.59px); animation-timing-function: linear; }
  79.73% { transform: translate(13.04px, 11.97px); animation-timing-function: linear; }
  95.33%, 100% { transform: translate(12px, 12px); animation-timing-function: linear; }
}
@keyframes la-box-e0 {
  0%, 2% { transform: rotate(150.95deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
  17.6% { transform: rotate(156.29deg); stroke-dasharray: 10.9 99; animation-timing-function: linear; }
  33.07% { transform: rotate(167.55deg); stroke-dasharray: 12.11 99; animation-timing-function: linear; }
  48.67% { transform: rotate(180deg); stroke-dasharray: 12.73 99; animation-timing-function: linear; }
  64.27% { transform: rotate(192.45deg); stroke-dasharray: 12.11 99; animation-timing-function: linear; }
  79.73% { transform: rotate(203.71deg); stroke-dasharray: 10.9 99; animation-timing-function: linear; }
  95.33%, 100% { transform: rotate(209.05deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
}
@keyframes la-box-v1 {
  0%, 2% { transform: translate(12px, 12px); animation-timing-function: linear; }
  17.6% { transform: translate(10.96px, 11.97px); animation-timing-function: linear; }
  33.07% { transform: translate(8.44px, 11.59px); animation-timing-function: linear; }
  48.67% { transform: translate(5.64px, 10.54px); animation-timing-function: linear; }
  64.27% { transform: translate(3.74px, 8.98px); animation-timing-function: linear; }
  79.73% { transform: translate(3.06px, 7.58px); animation-timing-function: linear; }
  95.33%, 100% { transform: translate(3px, 7px); animation-timing-function: linear; }
}
@keyframes la-box-e1 {
  0%, 2% { transform: rotate(-150.95deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
  17.6% { transform: rotate(-144.91deg); stroke-dasharray: 9.65 99; animation-timing-function: linear; }
  33.07% { transform: rotate(-125.57deg); stroke-dasharray: 8.08 99; animation-timing-function: linear; }
  48.67% { transform: rotate(-90deg); stroke-dasharray: 7.07 99; animation-timing-function: linear; }
  64.27% { transform: rotate(-54.43deg); stroke-dasharray: 8.08 99; animation-timing-function: linear; }
  79.73% { transform: rotate(-35.09deg); stroke-dasharray: 9.65 99; animation-timing-function: linear; }
  95.33%, 100% { transform: rotate(-29.05deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
}
@keyframes la-box-v2 {
  0%, 2% { transform: translate(3px, 7px); animation-timing-function: linear; }
  17.6% { transform: translate(3.06px, 6.42px); animation-timing-function: linear; }
  33.07% { transform: translate(3.74px, 5.02px); animation-timing-function: linear; }
  48.67% { transform: translate(5.64px, 3.46px); animation-timing-function: linear; }
  64.27% { transform: translate(8.44px, 2.41px); animation-timing-function: linear; }
  79.73% { transform: translate(10.96px, 2.03px); animation-timing-function: linear; }
  95.33%, 100% { transform: translate(12px, 2px); animation-timing-function: linear; }
}
@keyframes la-box-e2 {
  0%, 2% { transform: rotate(-29.05deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
  17.6% { transform: rotate(-23.71deg); stroke-dasharray: 10.9 99; animation-timing-function: linear; }
  33.07% { transform: rotate(-12.45deg); stroke-dasharray: 12.11 99; animation-timing-function: linear; }
  48.67% { transform: rotate(0deg); stroke-dasharray: 12.73 99; animation-timing-function: linear; }
  64.27% { transform: rotate(12.45deg); stroke-dasharray: 12.11 99; animation-timing-function: linear; }
  79.73% { transform: rotate(23.71deg); stroke-dasharray: 10.9 99; animation-timing-function: linear; }
  95.33%, 100% { transform: rotate(29.05deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
}
@keyframes la-box-goes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.67%, 100% { opacity: 0; }
}
@keyframes la-box-v3 {
  0%, 2% { transform: translate(12px, 2px); animation-timing-function: linear; }
  17.6% { transform: translate(13.04px, 2.03px); animation-timing-function: linear; }
  33.07% { transform: translate(15.56px, 2.41px); animation-timing-function: linear; }
  48.67% { transform: translate(18.36px, 3.46px); animation-timing-function: linear; }
  64.27% { transform: translate(20.26px, 5.02px); animation-timing-function: linear; }
  79.73% { transform: translate(20.94px, 6.42px); animation-timing-function: linear; }
  95.33%, 100% { transform: translate(21px, 7px); animation-timing-function: linear; }
}
@keyframes la-box-e3 {
  0%, 2% { transform: rotate(29.05deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
  17.6% { transform: rotate(35.09deg); stroke-dasharray: 9.65 99; animation-timing-function: linear; }
  33.07% { transform: rotate(54.43deg); stroke-dasharray: 8.08 99; animation-timing-function: linear; }
  48.67% { transform: rotate(90deg); stroke-dasharray: 7.07 99; animation-timing-function: linear; }
  64.27% { transform: rotate(125.57deg); stroke-dasharray: 8.08 99; animation-timing-function: linear; }
  79.73% { transform: rotate(144.91deg); stroke-dasharray: 9.65 99; animation-timing-function: linear; }
  95.33%, 100% { transform: rotate(150.95deg); stroke-dasharray: 10.3 99; animation-timing-function: linear; }
}
@keyframes la-box-comes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.67%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-box .la-box__real, .la-box .la-box__fx-cube, .la-box .la-box__fx-cube-v0, .la-box .la-box__fx-cube-e0, .la-box .la-box__fx-cube-v1, .la-box .la-box__fx-cube-e1, .la-box .la-box__fx-cube-v2, .la-box .la-box__fx-cube-e2, .la-box .la-box__fx-cube-goes, .la-box .la-box__fx-cube-v3, .la-box .la-box__fx-cube-e3, .la-box .la-box__fx-cube-comes { animation: none !important; } }
`

export function BoxIcon({ size = 24, animate, className, ...props }: BoxIconProps) {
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
      className={`la-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-box__real">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </g>
      <g className="la-box__fx-cube">
        <g className="la-box__fx-cube-v0">
          <path className="la-box__fx-cube-in" d="M0 0v10" />
          <path className="la-box__fx-cube-e0" d="M0 0h13" />
          <g transform="translate(0 10)">
            <path className="la-box__fx-cube-e0" d="M0 0h13" />
          </g>
        </g>
        <g className="la-box__fx-cube-v1">
          <path className="la-box__fx-cube-in" d="M0 0v10" />
          <path className="la-box__fx-cube-e1" d="M0 0h13" />
          <g className="la-box__fx-cube-goes" transform="translate(0 10)">
            <path className="la-box__fx-cube-e1" d="M0 0h13" />
          </g>
        </g>
        <g className="la-box__fx-cube-v2">
          <path className="la-box__fx-cube-goes" d="M0 0v10" />
          <path className="la-box__fx-cube-e2" d="M0 0h13" />
        </g>
        <g className="la-box__fx-cube-v3">
          <path className="la-box__fx-cube-comes" d="M0 0v10" />
          <path className="la-box__fx-cube-e3" d="M0 0h13" />
          <g className="la-box__fx-cube-comes" transform="translate(0 10)">
            <path className="la-box__fx-cube-e3" d="M0 0h13" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BoxIcon
