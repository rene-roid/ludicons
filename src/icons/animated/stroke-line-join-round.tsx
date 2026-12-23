import type { SVGProps } from 'react'

export interface StrokeLineJoinRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How a round join is made: a compass arm reaches out from the corner of the dashed path, swings back and wipes the outer
// corner away, then swings round once more and draws it as one round arc. Arm and arc share the same angle and easing.
const css = `
.la-stroke-line-join-round .la-stroke-line-join-round__fx-edges, .la-stroke-line-join-round .la-stroke-line-join-round__fx-arc, .la-stroke-line-join-round .la-stroke-line-join-round__fx-arm, .la-stroke-line-join-round .la-stroke-line-join-round__fx-nib { opacity: 0; }
.la-stroke-line-join-round .la-stroke-line-join-round__swing { transform-box: view-box; transform-origin: 11px 13px; }
.la-stroke-line-join-round .la-stroke-line-join-round__fx-nib { transform-box: fill-box; transform-origin: center; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__outline, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__outline { animation: la-stroke-line-join-round-hide 1.1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-edges, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-edges { animation: la-stroke-line-join-round-show 1.1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-arc, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-arc { animation: la-stroke-line-join-round-show 1.1s both, la-stroke-line-join-round-arc 1.1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__swing, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__swing { animation: la-stroke-line-join-round-swing 1.1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-arm, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-arm { animation: la-stroke-line-join-round-arm 1.1s both; }
.la-stroke-line-join-round:hover .la-stroke-line-join-round__fx-nib, .la-stroke-line-join-round.la-on .la-stroke-line-join-round__fx-nib { animation: la-stroke-line-join-round-nib 1.1s both; }
@keyframes la-stroke-line-join-round-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-stroke-line-join-round-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stroke-line-join-round-swing {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  36%, 44% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-stroke-line-join-round-arc {
  0%, 15% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  36%, 44% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  72%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; }
}
@keyframes la-stroke-line-join-round-arm {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  14%, 74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@keyframes la-stroke-line-join-round-nib {
  0% { opacity: 0; transform: translateX(-10px) scale(.4); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateX(-10px) scale(.4); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  14%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90% { opacity: 1; transform: translateX(-10px) scale(.4); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: translateX(-10px) scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-line-join-round .la-stroke-line-join-round__outline, .la-stroke-line-join-round .la-stroke-line-join-round__fx-edges, .la-stroke-line-join-round .la-stroke-line-join-round__fx-arc, .la-stroke-line-join-round .la-stroke-line-join-round__swing, .la-stroke-line-join-round .la-stroke-line-join-round__fx-arm, .la-stroke-line-join-round .la-stroke-line-join-round__fx-nib { animation: none !important; } }
`

export function StrokeLineJoinRoundIcon({ size = 24, animate, className, ...props }: StrokeLineJoinRoundIconProps) {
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
      className={`la-stroke-line-join-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 21v-2.002" />
      <path className="la-stroke-line-join-round__outline" d="M3 3h8a10 10 0 0 1 10 10v8" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <path className="la-stroke-line-join-round__fx-edges" d="M3 3h8M21 13v8" />
      <path className="la-stroke-line-join-round__fx-arc" d="M11 3a10 10 0 0 1 10 10" pathLength={1} />
      <g className="la-stroke-line-join-round__swing">
        <path className="la-stroke-line-join-round__fx-arm" d="M11 13h10" pathLength={1} />
        <circle className="la-stroke-line-join-round__fx-nib" cx="21" cy="13" r="2.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default StrokeLineJoinRoundIcon
