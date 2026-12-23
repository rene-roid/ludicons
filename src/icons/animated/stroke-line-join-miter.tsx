import type { SVGProps } from 'react'

export interface StrokeLineJoinMiterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The corner is cut back flat; then the two outer edges shoot on until they meet in the sharp point.
const css = `
.la-stroke-line-join-miter .la-stroke-line-join-miter__fx-arm, .la-stroke-line-join-miter .la-stroke-line-join-miter__fx-cut { opacity: 0; }
.la-stroke-line-join-miter .la-stroke-line-join-miter__fx-cut { transform-box: view-box; transform-origin: 14.5px 9.5px; }
.la-stroke-line-join-miter:hover .la-stroke-line-join-miter__outline, .la-stroke-line-join-miter.la-on .la-stroke-line-join-miter__outline { animation: la-stroke-line-join-miter-hide 0.9s both; }
.la-stroke-line-join-miter:hover .la-stroke-line-join-miter__fx-arm, .la-stroke-line-join-miter.la-on .la-stroke-line-join-miter__fx-arm { animation: la-stroke-line-join-miter-show 0.9s both, la-stroke-line-join-miter-arm 0.9s both; }
.la-stroke-line-join-miter:hover .la-stroke-line-join-miter__fx-cut, .la-stroke-line-join-miter.la-on .la-stroke-line-join-miter__fx-cut { animation: la-stroke-line-join-miter-show 0.9s both, la-stroke-line-join-miter-cut 0.9s both; }
@keyframes la-stroke-line-join-miter-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 1; }
}
@keyframes la-stroke-line-join-miter-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; }
}
@keyframes la-stroke-line-join-miter-arm {
  0% { stroke-dasharray: 18 40; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 52% { stroke-dasharray: 5 40; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { stroke-dasharray: 18 40; }
}
@keyframes la-stroke-line-join-miter-cut {
  0% { transform: translate(6.5px, -6.5px) rotate(45deg) scaleX(.01) rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 52% { transform: translate(0, 0) rotate(45deg) scaleX(1) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { transform: translate(6.5px, -6.5px) rotate(45deg) scaleX(.01) rotate(-45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-join-miter .la-stroke-line-join-miter__outline, .la-stroke-line-join-miter .la-stroke-line-join-miter__fx-arm, .la-stroke-line-join-miter .la-stroke-line-join-miter__fx-cut { animation: none !important; } }
`

export function StrokeLineJoinMiterIcon({ size = 24, animate, className, ...props }: StrokeLineJoinMiterIconProps) {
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
      className={`la-stroke-line-join-miter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 21v-2.002" />
      <path className="la-stroke-line-join-miter__outline" d="M3 3h16a2 2 0 0 1 2 2v16" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <path className="la-stroke-line-join-miter__fx-arm" d="M3 3h18" />
      <path className="la-stroke-line-join-miter__fx-arm" d="M21 21V3" />
      <path className="la-stroke-line-join-miter__fx-cut" d="m8 3 13 13" />
    </svg>
  )
}

export default StrokeLineJoinMiterIcon
