import type { SVGProps } from 'react'

export interface StrokeLineJoinBevelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two edges run on until they meet in a sharp point; then the point is sliced off in one straight cut
// and the loose tip flies off.
const css = `
.la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-arm, .la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-cut, .la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-chip { opacity: 0; }
.la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-cut { transform-box: view-box; transform-origin: 14.5px 9.5px; }
.la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-chip { transform-box: view-box; transform-origin: 21px 3px; }
.la-stroke-line-join-bevel:hover .la-stroke-line-join-bevel__outline, .la-stroke-line-join-bevel.la-on .la-stroke-line-join-bevel__outline { animation: la-stroke-line-join-bevel-hide 0.9s both; }
.la-stroke-line-join-bevel:hover .la-stroke-line-join-bevel__fx-arm, .la-stroke-line-join-bevel.la-on .la-stroke-line-join-bevel__fx-arm { animation: la-stroke-line-join-bevel-show 0.9s both, la-stroke-line-join-bevel-arm 0.9s both; }
.la-stroke-line-join-bevel:hover .la-stroke-line-join-bevel__fx-cut, .la-stroke-line-join-bevel.la-on .la-stroke-line-join-bevel__fx-cut { animation: la-stroke-line-join-bevel-show 0.9s both, la-stroke-line-join-bevel-cut 0.9s both; }
.la-stroke-line-join-bevel:hover .la-stroke-line-join-bevel__fx-chip, .la-stroke-line-join-bevel.la-on .la-stroke-line-join-bevel__fx-chip { animation: la-stroke-line-join-bevel-chip 0.9s both; }
@keyframes la-stroke-line-join-bevel-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 1; }
}
@keyframes la-stroke-line-join-bevel-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; }
}
@keyframes la-stroke-line-join-bevel-arm {
  0% { stroke-dasharray: 9 40; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 54% { stroke-dasharray: 18 40; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { stroke-dasharray: 9 40; }
}
@keyframes la-stroke-line-join-bevel-cut {
  0% { transform: translate(2px, -2px) rotate(45deg) scaleX(.692) rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 54% { transform: translate(6.5px, -6.5px) rotate(45deg) scaleX(.01) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { transform: translate(2px, -2px) rotate(45deg) scaleX(.692) rotate(-45deg); }
}
@keyframes la-stroke-line-join-bevel-chip {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: translate(1px, -1px); animation-timing-function: ease-in; }
  94%, 99% { opacity: 1; transform: translate(1px, -1px) scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(1px, -1px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-join-bevel .la-stroke-line-join-bevel__outline, .la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-arm, .la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-cut, .la-stroke-line-join-bevel .la-stroke-line-join-bevel__fx-chip { animation: none !important; } }
`

export function StrokeLineJoinBevelIcon({ size = 24, animate, className, ...props }: StrokeLineJoinBevelIconProps) {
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
      className={`la-stroke-line-join-bevel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 21v-2.002" />
      <path className="la-stroke-line-join-bevel__outline" d="M3 3h8.002a2.4 2.4 0 0 1 1.704.706l7.588 7.588A2.4 2.4 0 0 1 21 12.998V21" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <path className="la-stroke-line-join-bevel__fx-arm" d="M3 3h18" />
      <path className="la-stroke-line-join-bevel__fx-arm" d="M21 21V3" />
      <path className="la-stroke-line-join-bevel__fx-cut" d="m8 3 13 13" />
      <path className="la-stroke-line-join-bevel__fx-chip" d="M17.5 3H21v3.5z" fill="currentColor" />
    </svg>
  )
}

export default StrokeLineJoinBevelIcon
