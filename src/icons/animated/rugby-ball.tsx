import { useId, type SVGProps } from 'react'

export interface RugbyBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A conversion: the ball is set down on its tee and the H-shaped posts rise behind it; it is kicked up end over end, sails between the
// posts over the bar, and then it is thrown back to you.
const css = `
.la-rugby-ball .la-rugby-ball__ball, .la-rugby-ball .la-rugby-ball__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-rugby-ball .la-rugby-ball__fx-solid, .la-rugby-ball .la-rugby-ball__fx-post, .la-rugby-ball .la-rugby-ball__fx-bar { opacity: 0; }
.la-rugby-ball:hover .la-rugby-ball__ball, .la-rugby-ball.la-on .la-rugby-ball__ball, .la-rugby-ball:hover .la-rugby-ball__hole, .la-rugby-ball.la-on .la-rugby-ball__hole { animation: la-rugby-ball-kick 1.3s both; }
.la-rugby-ball:hover .la-rugby-ball__fx-solid, .la-rugby-ball.la-on .la-rugby-ball__fx-solid { animation: la-rugby-ball-solid 1.3s steps(1, end) both; }
.la-rugby-ball:hover .la-rugby-ball__laces, .la-rugby-ball.la-on .la-rugby-ball__laces { animation: la-rugby-ball-laces 1.3s steps(1, end) both; }
.la-rugby-ball:hover .la-rugby-ball__fx-post, .la-rugby-ball.la-on .la-rugby-ball__fx-post { animation: la-rugby-ball-post 1.3s both; }
.la-rugby-ball:hover .la-rugby-ball__fx-bar, .la-rugby-ball.la-on .la-rugby-ball__fx-bar { animation: la-rugby-ball-bar 1.3s both; }
@keyframes la-rugby-ball-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  19.23% { transform: translate(0, 6px) scale(.46); animation-timing-function: ease-out; }
  29.23% { transform: translate(0, 6.6px) scale(.46) rotate(-16deg); animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  56.92%, 65.38% { transform: translate(0, -5.4px) scale(.4) rotate(360deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.77% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.85%, 100% { transform: none; }
}
@keyframes la-rugby-ball-solid {
  0% { opacity: 0; }
  10% { opacity: 1; }
  73.85%, 100% { opacity: 0; }
}
@keyframes la-rugby-ball-laces {
  0% { opacity: 1; }
  10% { opacity: 0; }
  73.85%, 100% { opacity: 1; }
}
@keyframes la-rugby-ball-post {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  13.08% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15%, 59.23% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.46% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  68.54%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@keyframes la-rugby-ball-bar {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  20.77% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.77%, 56.92% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.85% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  63.92%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@media (prefers-reduced-motion: reduce) { .la-rugby-ball .la-rugby-ball__ball, .la-rugby-ball .la-rugby-ball__hole, .la-rugby-ball .la-rugby-ball__fx-solid, .la-rugby-ball .la-rugby-ball__laces, .la-rugby-ball .la-rugby-ball__fx-post, .la-rugby-ball .la-rugby-ball__fx-bar { animation: none !important; } }
`

export function RugbyBallIcon({ size = 24, animate, className, ...props }: RugbyBallIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const airId = `la-rugby-ball-air-${uid}`
  const seamId = `la-rugby-ball-seam-${uid}`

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
      className={`la-rugby-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={airId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-rugby-ball__hole" fill="#000" stroke="#000" strokeWidth={6} d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718-.798-.8-2.778-1.162-5.717-.805" />
        </mask>
        <mask id={seamId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={2.2} d="M17 7 7 17m3-7 4 4m-1-7 4 4M7 13l4 4" />
        </mask>
      </defs>
      <g mask={`url(#${airId})`}>
        <path className="la-rugby-ball__fx-post" pathLength={1} d="M4 23V2" />
        <path className="la-rugby-ball__fx-post" pathLength={1} d="M20 23V2" />
        <path className="la-rugby-ball__fx-bar" pathLength={1} d="M4 14h16" />
      </g>
      <g className="la-rugby-ball__ball">
        <path d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718-.798-.8-2.778-1.162-5.717-.805" />
        <g className="la-rugby-ball__laces">
          <path d="m10 10 4 4" />
          <path d="m13 7 4 4" />
          <path d="M17 7 7 17" />
          <path d="m7 13 4 4" />
        </g>
        <g mask={`url(#${seamId})`}>
          <path className="la-rugby-ball__fx-solid" fill="currentColor" d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718-.798-.8-2.778-1.162-5.717-.805" />
        </g>
      </g>
    </svg>
  )
}

export default RugbyBallIcon
