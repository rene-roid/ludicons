import { useId, type SVGProps } from 'react'

export interface FaceSlightlyFrowningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bursts into tears: it tries to hold it in, its lip trembling; then its eyes screw shut and it bawls, tears pouring down
// both cheeks and pooling at its chin while it goes waah, waah, waah. The tears run dry, and it is only a little sad.
const css = `
.la-face-slightly-frowning .la-face-slightly-frowning__mouth { transform-box: view-box; transform-origin: 12px 15.5px; }
.la-face-slightly-frowning .la-face-slightly-frowning__fx-cry, .la-face-slightly-frowning .la-face-slightly-frowning__fx-stream { opacity: 0; }
.la-face-slightly-frowning .la-face-slightly-frowning__fx-cry-wail { transform-box: view-box; transform-origin: 12px 13.4px; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__mouth, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__mouth { animation: la-face-slightly-frowning-mouth 1.3s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__dry, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__dry { animation: la-face-slightly-frowning-dry 1.3s steps(1, end) both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-cry, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-cry { animation: la-face-slightly-frowning-fx-cry 1.3s steps(1, end) both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-cry-wail, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-cry-wail { animation: la-face-slightly-frowning-fx-cry-wail 1.3s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-stream, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-stream { animation: la-face-slightly-frowning-fx-stream 1.3s steps(1, end) both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-stream-run, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-stream-run { animation: la-face-slightly-frowning-fx-stream-run 1.3s both; }
.la-face-slightly-frowning:hover .la-face-slightly-frowning__fx-stream-pool, .la-face-slightly-frowning.la-on .la-face-slightly-frowning__fx-stream-pool { animation: la-face-slightly-frowning-fx-stream-pool 1.3s both; }
@keyframes la-face-slightly-frowning-mouth {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.38% { transform: translateY(-.6px) scaleX(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  10% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.62% { transform: translateY(-.8px) scaleX(.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.23% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.85% { transform: translateY(-.8px) scaleX(.7); animation-timing-function: steps(1, end); }
  83.85% { transform: translateY(-.6px) scaleX(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38%, 100% { transform: none; }
}
@keyframes la-face-slightly-frowning-dry {
  0% { opacity: 1; }
  24.62% { opacity: 0; }
  83.08%, 100% { opacity: 1; }
}
@keyframes la-face-slightly-frowning-fx-cry {
  0% { opacity: 0; }
  24.62% { opacity: 1; }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-face-slightly-frowning-fx-cry-wail {
  0% { transform: scale(.6); animation-timing-function: steps(1, end); }
  24.62% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.31% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.23% { transform: scale(1, .7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.15% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.08% { transform: scale(1, .7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.92% { transform: scale(1, .7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.08%, 100% { transform: none; }
}
@keyframes la-face-slightly-frowning-fx-stream {
  0% { opacity: 0; }
  26.92% { opacity: 1; }
  90.77%, 100% { opacity: 0; }
}
@keyframes la-face-slightly-frowning-fx-stream-run {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  26.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  71.54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-face-slightly-frowning-fx-stream-pool {
  0% { transform: translateY(6px); animation-timing-function: steps(1, end); }
  36.92% { transform: translateY(6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: none; animation-timing-function: steps(1, end); }
  75.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.77%, 100% { transform: translateY(6px); }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-frowning .la-face-slightly-frowning__mouth, .la-face-slightly-frowning .la-face-slightly-frowning__dry, .la-face-slightly-frowning .la-face-slightly-frowning__fx-cry, .la-face-slightly-frowning .la-face-slightly-frowning__fx-cry-wail, .la-face-slightly-frowning .la-face-slightly-frowning__fx-stream, .la-face-slightly-frowning .la-face-slightly-frowning__fx-stream-run, .la-face-slightly-frowning .la-face-slightly-frowning__fx-stream-pool { animation: none !important; } }
`

export function FaceSlightlyFrowningIcon({ size = 24, animate, className, ...props }: FaceSlightlyFrowningIconProps) {
  const id = `la-face-slightly-frowning-${useId().replace(/\W/g, '')}`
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
      className={`la-face-slightly-frowning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-face`}><circle cx="12" cy="12" r="10" /></clipPath>
      </defs>
      <g className="la-face-slightly-frowning__dry">
        <path d="M15 10V9" />
        <path d="M9 10V9" />
        <path className="la-face-slightly-frowning__mouth" d="M9 16a5 5 0 0 1 6 0" />
      </g>
      <g className="la-face-slightly-frowning__fx-cry">
        <path className="la-face-slightly-frowning__fx-cry-art" d="M5.7 8.6q1.9 2.2 3.8 0M14.5 8.6q1.9 2.2 3.8 0" />
        <path className="la-face-slightly-frowning__fx-cry-wail" fill="currentColor" strokeWidth={1.2} d="M10 16.6c-.3-4.2 4.3-4.2 4 0z" />
      </g>
      <g className="la-face-slightly-frowning__fx-stream" clipPath={`url(#${id}-face)`}>
        <path className="la-face-slightly-frowning__fx-stream-run" pathLength={1} strokeWidth={2.6} d="M7.6 12v9" />
        <path className="la-face-slightly-frowning__fx-stream-run" pathLength={1} strokeWidth={2.6} d="M16.4 12v9" />
        <path className="la-face-slightly-frowning__fx-stream-pool" fill="currentColor" stroke="none" d="M-9 19q3-1.8 6 0t6 0 6 0 6 0 6 0 6 0v6H-9z" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceSlightlyFrowningIcon
