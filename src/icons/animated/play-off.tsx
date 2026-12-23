import type { SVGProps } from 'react'

export interface PlayOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playback refused: the slash pulls out and the triangle heals whole, is cocked back and kicks forward to play; then the slash
// strikes through, knocks it back into its cuts and the whole sign takes the blow and stands dead.
const css = `
.la-play-off__tri { transform-box: view-box; transform-origin: 5px 12px; }
.la-play-off__fx-whole { opacity: 0; }
.la-play-off:hover .la-play-off__all, .la-play-off.la-on .la-play-off__all { animation: la-play-off-jolt 1.1s both; }
.la-play-off:hover .la-play-off__tri, .la-play-off.la-on .la-play-off__tri { animation: la-play-off-kick 1.1s both; }
.la-play-off:hover .la-play-off__cut, .la-play-off.la-on .la-play-off__cut { animation: la-play-off-cut 1.1s steps(1, end) both; }
.la-play-off:hover .la-play-off__fx-whole, .la-play-off.la-on .la-play-off__fx-whole { animation: la-play-off-whole 1.1s steps(1, end) both; }
.la-play-off:hover .la-play-off__slash, .la-play-off.la-on .la-play-off__slash { animation: la-play-off-slash 1.1s both; }
@keyframes la-play-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 53% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-play-off-cut {
  0% { opacity: 1; }
  10%, 57.9% { opacity: 0; }
  58%, 100% { opacity: 1; }
}
@keyframes la-play-off-whole {
  0% { opacity: 0; }
  10%, 57.9% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-play-off-jolt {
  0%, 58% { transform: none; animation-timing-function: steps(1, end); }
  60%, 69% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-play-off-kick {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  29%, 33% { transform: translateX(-3px) scaleX(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-play-off .la-play-off__all, .la-play-off .la-play-off__tri, .la-play-off .la-play-off__cut, .la-play-off .la-play-off__fx-whole, .la-play-off .la-play-off__slash { animation: none !important; } }
`

export function PlayOffIcon({ size = 24, animate, className, ...props }: PlayOffIconProps) {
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
      className={`la-play-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-play-off__all">
        <g className="la-play-off__tri">
          <g className="la-play-off__cut">
            <path d="m10.215 4.56 9.79 5.71a2 2 0 0 1 .003 3.458l-.393.23" />
            <path d="m16.042 16.042-8.034 4.686A2 2 0 0 1 5 19V5" />
          </g>
          {/* the uncut triangle, shown only while the slash is away */}
          <path className="la-play-off__fx-whole" d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
        </g>
        <path className="la-play-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PlayOffIcon
